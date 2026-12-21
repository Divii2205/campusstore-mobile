// Development tests for the account form rules. Run with: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { cleanAuthValues, hasErrors, validateAuthForm } from '../src/auth/validation.ts';

const ok = { fullName: 'Asha Verma', email: 'asha@college.edu', password: 'longenough1', confirmPassword: 'longenough1' };
const withValues = (patch) => ({ ...ok, ...patch });

test('A16: a complete sign-up form has no errors', () => {
  assert.equal(hasErrors(validateAuthForm('signup', ok)), false);
});

test('A16: blank email is blocked in both modes', () => {
  for (const mode of ['signup', 'signin']) {
    assert.equal(validateAuthForm(mode, withValues({ email: '' })).email, 'Enter your email address.');
    assert.equal(validateAuthForm(mode, withValues({ email: '   ' })).email, 'Enter your email address.');
  }
});

test('A16: malformed emails are blocked', () => {
  for (const email of ['asha', 'asha@', '@college.edu', 'asha@college', 'asha@college.', 'a b@college.edu', 'asha@@college.edu', 'asha@college.e']) {
    assert.ok(validateAuthForm('signin', withValues({ email })).email, `should reject ${email}`);
  }
});

test('A16: reasonable emails are accepted, with surrounding spaces ignored', () => {
  for (const email of ['asha@college.edu', ' asha@college.edu ', 'asha.v+shop@mail.college.ac.in', 'A@B.co']) {
    assert.equal(validateAuthForm('signin', withValues({ email })).email, undefined, `should accept ${email}`);
  }
});

test('A16: sign-up password needs 8 characters (7 fails, 8 passes)', () => {
  assert.ok(validateAuthForm('signup', withValues({ password: '1234567', confirmPassword: '1234567' })).password);
  assert.equal(validateAuthForm('signup', withValues({ password: '12345678', confirmPassword: '12345678' })).password, undefined);
});

test('A16: mismatched confirmation is blocked, and case matters', () => {
  assert.ok(validateAuthForm('signup', withValues({ confirmPassword: 'longenough2' })).confirmPassword);
  assert.ok(validateAuthForm('signup', withValues({ confirmPassword: 'LONGENOUGH1' })).confirmPassword);
  assert.ok(validateAuthForm('signup', withValues({ confirmPassword: '' })).confirmPassword);
});

test('A16: sign-in never asks for a name or a confirmation', () => {
  const errors = validateAuthForm('signin', { fullName: '', email: 'asha@college.edu', password: 'x', confirmPassword: '' });
  assert.deepEqual(errors, {});
});

test('A16: sign-in does not apply the 8 character rule (only that a password is given)', () => {
  assert.equal(validateAuthForm('signin', withValues({ password: 'short' })).password, undefined);
  assert.ok(validateAuthForm('signin', withValues({ password: '' })).password);
});

test('A16: a blank name is blocked on sign-up only', () => {
  assert.ok(validateAuthForm('signup', withValues({ fullName: '   ' })).fullName);
  assert.equal(validateAuthForm('signin', withValues({ fullName: '' })).fullName, undefined);
});

test('A16: cleanAuthValues trims name and email but never touches the password', () => {
  const cleaned = cleanAuthValues({ fullName: '  Asha Verma ', email: ' asha@college.edu  ', password: '  pass word  ', confirmPassword: '  pass word  ' });
  assert.equal(cleaned.fullName, 'Asha Verma');
  assert.equal(cleaned.email, 'asha@college.edu');
  assert.equal(cleaned.password, '  pass word  ');
  assert.equal(cleaned.confirmPassword, '  pass word  ');
});

test('A16: a password made only of spaces is still a password (not trimmed to empty)', () => {
  assert.equal(validateAuthForm('signin', withValues({ password: '        ' })).password, undefined);
});
