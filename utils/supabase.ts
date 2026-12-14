import { createClient, type SupabaseClient } from '@supabase/supabase-js';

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
    // This app only reads the catalogue, so no sign-in session is kept.
    const client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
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
