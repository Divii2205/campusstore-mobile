import { supabase, supabaseConfigError } from '../../utils/supabase';
import { interpretAuthResponse, type AuthOutcome } from './authMessages';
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
