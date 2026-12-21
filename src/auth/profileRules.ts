/**
 * What the profile screen shows, and how failures are told apart.
 * Pure functions, so they can be tested without a device or a network.
 *
 * User metadata (like the full name) can be changed by the user. It is used
 * only to DISPLAY something. It is never used to decide who may do what.
 */

export type ProfileUser = {
  email?: string | null;
  created_at?: string | null;
  user_metadata?: Record<string, unknown> | null;
};

export type ProfileFailure = 'network' | 'expired' | 'unknown';

export const NAME_FALLBACK = 'Name not set';
export const DATE_FALLBACK = 'Not available';

/** The saved full name, or a safe fallback. Anything that is not text is ignored. */
export function displayName(user: ProfileUser): string {
  const name = user.user_metadata?.full_name;
  return typeof name === 'string' && name.trim().length > 0 ? name.trim() : NAME_FALLBACK;
}

const firstLetter = (text: string): string => Array.from(text)[0]?.toUpperCase() ?? '';

/** Up to two capital letters: the first and last word of the name. Falls back to the email, then "?". */
export function initialsFor(user: ProfileUser): string {
  const name = displayName(user);
  if (name !== NAME_FALLBACK) {
    const words = name.split(/\s+/).filter(Boolean);
    const first = firstLetter(words[0]);
    const last = words.length > 1 ? firstLetter(words[words.length - 1]) : '';
    return first + last;
  }
  const local = (user.email ?? '').split('@')[0].trim();
  return firstLetter(local) || '?';
}

/** "21 December 2026" in UTC, or a fallback when the date is missing or not a date. */
export function createdLabel(user: ProfileUser): string {
  const raw = user.created_at;
  if (typeof raw !== 'string' || raw.length === 0) return DATE_FALLBACK;
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return DATE_FALLBACK;
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function emailLabel(user: ProfileUser): string {
  const email = user.email?.trim();
  return email && email.length > 0 ? email : 'No email on record';
}

type ErrorLike = { message?: string; status?: number; code?: string; name?: string } | null | undefined;

/** Network trouble can be retried. An expired session needs a new sign-in. */
export function classifyProfileError(error: ErrorLike): ProfileFailure {
  if (!error) return 'unknown';
  const text = error.message ?? '';
  if (
    error.status === 0 ||
    error.name === 'AuthRetryableFetchError' ||
    /failed to fetch|network|fetch failed|load failed/i.test(text)
  ) {
    return 'network';
  }
  const expiredCodes = [
    'bad_jwt',
    'session_not_found',
    'session_expired',
    'refresh_token_not_found',
    'refresh_token_already_used',
    'user_not_found',
    'no_authorization',
  ];
  if (
    error.name === 'AuthSessionMissingError' ||
    (error.code !== undefined && expiredCodes.includes(error.code)) ||
    error.status === 401 ||
    error.status === 403
  ) {
    return 'expired';
  }
  return 'unknown';
}
