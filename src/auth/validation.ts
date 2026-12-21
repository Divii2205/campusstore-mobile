/**
 * Form rules for the account screen. Pure functions, so they can be tested without a device.
 *
 * Valid form, sign up:  name given, email looks like an email, password has at least
 *                       8 characters, confirmation matches the password exactly.
 * Valid form, sign in:  email looks like an email and a password is given.
 *
 * Name and email are trimmed. The password is never trimmed or changed.
 */

export type AuthMode = 'signup' | 'signin';

export type AuthValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type AuthErrors = Partial<Record<keyof AuthValues, string>>;

export const MIN_PASSWORD_LENGTH = 8;

/** A reasonable shape check: something, an @, something, a dot, a 2+ letter ending. No spaces. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateAuthForm(mode: AuthMode, values: AuthValues): AuthErrors {
  const errors: AuthErrors = {};
  const email = values.email.trim();

  if (mode === 'signup' && values.fullName.trim().length === 0) {
    errors.fullName = 'Enter your full name.';
  }

  if (email.length === 0) {
    errors.email = 'Enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address, like name@college.edu.';
  }

  if (values.password.length === 0) {
    errors.password = 'Enter your password.';
  } else if (mode === 'signup' && values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  if (mode === 'signup') {
    if (values.confirmPassword.length === 0) {
      errors.confirmPassword = 'Type your password again.';
    } else if (values.confirmPassword !== values.password) {
      errors.confirmPassword = 'The two passwords do not match.';
    }
  }

  return errors;
}

/** The values that are safe to send on: name and email trimmed, password untouched. */
export function cleanAuthValues(values: AuthValues): AuthValues {
  return {
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    password: values.password,
    confirmPassword: values.confirmPassword,
  };
}

export const hasErrors = (errors: AuthErrors): boolean => Object.keys(errors).length > 0;
