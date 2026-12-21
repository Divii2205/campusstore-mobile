/**
 * What an answer from Supabase Auth means, and the plain message to show.
 * Pure functions with no network and no secrets, so they are easy to test.
 *
 * Rules:
 *  - Only a response with a real session counts as signed in.
 *  - A user without a session is NOT signed in.
 *  - Messages never repeat the email, the password or any token.
 */
import type { AuthMode } from './validation';

export type AuthOutcome =
  | { kind: 'signed-in' }
  | { kind: 'needs-confirmation' }
  | { kind: 'error'; message: string };

export type AuthErrorLike = {
  message?: string;
  status?: number;
  code?: string;
  name?: string;
} | null;

/** The part of the SDK answer that matters. Tokens are only checked, never copied. */
export type AuthDataLike = {
  user?: { identities?: unknown[] | null } | null;
  session?: { access_token?: string } | null;
} | null;

export function describeAuthError(mode: AuthMode, error: AuthErrorLike): string {
  const code = error?.code ?? '';
  const text = error?.message ?? '';

  if (
    error?.status === 0 ||
    error?.name === 'AuthRetryableFetchError' ||
    /failed to fetch|network|fetch failed|load failed/i.test(text)
  ) {
    return 'Could not reach the server. Check your connection and try again.';
  }
  if (code === 'invalid_credentials' || /invalid login credentials/i.test(text)) {
    return 'The email or password is not correct.';
  }
  if (code === 'user_already_exists' || /already registered|already been registered/i.test(text)) {
    return 'An account with this email already exists. Try signing in.';
  }
  if (code === 'email_not_confirmed' || /email not confirmed/i.test(text)) {
    return 'Confirm your email first, then sign in.';
  }
  if (code === 'weak_password') {
    return 'That password is too weak. Try a longer one.';
  }
  if (code === 'email_address_invalid') {
    return 'That email address was not accepted. Check it and try again.';
  }
  if (code === 'signup_disabled') {
    return 'New sign-ups are turned off for this project.';
  }
  if (error?.status === 429 || /rate.?limit/i.test(code) || /rate limit/i.test(text)) {
    return 'Too many tries. Wait a minute, then try again.';
  }
  return mode === 'signup'
    ? 'Could not create the account. Please try again.'
    : 'Could not sign in. Please try again.';
}

export type SignOutResult =
  | { kind: 'signed-out' }
  | { kind: 'signed-out-here'; message: string }
  | { kind: 'failed'; message: string };

/** Shown on the form after a sign-out the server did not hear about. */
export const SIGNED_OUT_HERE_NOTICE =
  'You are signed out on this device. We could not reach the server to end the session there, so it will end on its own later.';

/**
 * What a sign-out really did.
 * The SDK removes the stored session first and only then tells the server. So after an error
 * the stored session tells the truth:
 *   still there  -> the sign-out failed, the shopper is still signed in
 *   gone         -> signed out on this device, but the server was not told
 */
export function interpretSignOut(error: AuthErrorLike, sessionStillStored: boolean): SignOutResult {
  if (!error) return { kind: 'signed-out' };
  if (sessionStillStored) return { kind: 'failed', message: describeSignOutError(error) };
  return { kind: 'signed-out-here', message: SIGNED_OUT_HERE_NOTICE };
}

/** The message when signing out fails and the shopper is still signed in. */
export function describeSignOutError(error: AuthErrorLike): string {
  const text = error?.message ?? '';
  if (error?.status === 0 || error?.name === 'AuthRetryableFetchError' || /failed to fetch|network|fetch failed|load failed/i.test(text)) {
    return 'Could not reach the server, so you are still signed in. Check your connection and try again.';
  }
  return 'Could not sign you out, so you are still signed in. Please try again.';
}

export function interpretAuthResponse(
  mode: AuthMode,
  data: AuthDataLike,
  error: AuthErrorLike,
): AuthOutcome {
  if (error) return { kind: 'error', message: describeAuthError(mode, error) };

  // A real session has an access token. A user object alone is not a sign-in.
  if (typeof data?.session?.access_token === 'string' && data.session.access_token.length > 0) {
    return { kind: 'signed-in' };
  }

  if (mode === 'signup' && data?.user) {
    // With email confirmation on, an address that is already used comes back as a
    // user with no identities. Do not pretend a new account was made.
    if (Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      return { kind: 'error', message: describeAuthError(mode, { code: 'user_already_exists' }) };
    }
    return { kind: 'needs-confirmation' };
  }

  return { kind: 'error', message: describeAuthError(mode, { code: 'unknown' }) };
}
