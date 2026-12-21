import { supabase, supabaseConfigError } from '../../utils/supabase';
import {
  interpretAuthResponse,
  interpretSignOut,
  type AuthOutcome,
  type SignOutResult,
} from './authMessages';
import type { AuthMode, AuthValues } from './validation';

/**
 * Sends the form to Supabase Auth. The password goes to the Auth service only.
 * It is never stored in our own tables, never logged and never kept in state
 * after a successful call.
 *
 * Returns what happened. It does not throw, and it does not touch the screen.
 */
export async function submitAuth(mode: AuthMode, values: AuthValues): Promise<AuthOutcome> {
  if (!supabase) {
    return {
      kind: 'error',
      message: supabaseConfigError ?? 'The app is not connected to Supabase yet.',
    };
  }

  try {
    const email = values.email.trim();
    const { data, error } =
      mode === 'signup'
        ? await supabase.auth.signUp({
            email,
            password: values.password,
            options: { data: { full_name: values.fullName.trim() } },
          })
        : await supabase.auth.signInWithPassword({ email, password: values.password });
    return interpretAuthResponse(mode, data, error);
  } catch (caught) {
    // A thrown network failure. Show a short message and keep the details out of the UI.
    return interpretAuthResponse(mode, null, {
      name: caught instanceof Error ? caught.name : undefined,
      message: caught instanceof Error ? caught.message : undefined,
      status: 0,
    });
  }
}

/**
 * Signs out on this device only (local scope).
 * The SDK removes the stored session first, then tells the server. If something goes wrong,
 * the stored session decides what to say, so the app never reports a false success
 * and never says "still signed in" when the device has in fact been signed out.
 */
export async function signOutLocal(): Promise<SignOutResult> {
  if (!supabase) {
    return {
      kind: 'failed',
      message: supabaseConfigError ?? 'The app is not connected to Supabase yet.',
    };
  }

  let error: { name?: string; message?: string; status?: number } | null = null;
  try {
    ({ error } = await supabase.auth.signOut({ scope: 'local' }));
  } catch (caught) {
    error = {
      name: caught instanceof Error ? caught.name : undefined,
      message: caught instanceof Error ? caught.message : undefined,
    };
  }
  if (!error) return { kind: 'signed-out' };

  // Look at what is really stored now. If we cannot tell, assume the shopper is still signed in.
  let stillStored = true;
  try {
    const { data } = await supabase.auth.getSession();
    stillStored = !!data.session;
  } catch {
    stillStored = true;
  }
  return interpretSignOut(error, stillStored);
}
