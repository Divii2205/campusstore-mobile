import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

/**
 * Supabase client for the app.
 *
 * It reads two public settings from the `.env` file (see `.env.example`):
 *   EXPO_PUBLIC_SUPABASE_URL  - the project address
 *   EXPO_PUBLIC_SUPABASE_KEY  - the PUBLISHABLE key
 *
 * Only the publishable key belongs here. It is safe in the app because it
 * only identifies the project. What it may do is decided by grants and RLS
 * policies in the database. Never put the secret / service_role key or the
 * database password in the app.
 *
 * If a setting is missing or wrong, `supabase` is `null` and
 * `supabaseConfigError` holds a readable message. Screens show that message
 * instead of crashing.
 *
 * Sign-in session: the SDK keeps it between app launches.
 *   - On a phone it uses AsyncStorage (the storage adapter the SDK documents).
 *   - On the web it uses the SDK's own browser storage (localStorage).
 * The app never writes tokens or passwords anywhere itself. See docs/AUTH.md.
 */
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

function buildClient(): { client: SupabaseClient | null; error: string | null } {
  if (!url || !key) {
    return {
      client: null,
      error:
        'The app is not connected to Supabase yet. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY to your .env file (copy .env.example), then restart Expo.',
    };
  }
  try {
    const client = createClient(url, key, {
      auth: {
        ...(Platform.OS === 'web' ? {} : { storage: AsyncStorage }),
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
    return { client, error: null };
  } catch {
    return {
      client: null,
      error:
        'EXPO_PUBLIC_SUPABASE_URL is not a valid address. Check your .env file, then restart Expo.',
    };
  }
}

const result = buildClient();

export const supabase: SupabaseClient | null = result.client;
export const supabaseConfigError: string | null = result.error;
