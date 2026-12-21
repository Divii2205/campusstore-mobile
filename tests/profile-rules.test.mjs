// Development tests for the profile display rules. Run with: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { classifyProfileError, createdLabel, displayName, emailLabel, initialsFor } from '../src/auth/profileRules.ts';

const user = (name, extra = {}) => ({ email: 'asha.verma@college.edu', created_at: '2026-12-21T09:30:00.000Z', user_metadata: name === undefined ? {} : { full_name: name }, ...extra });

test('A18: the full name comes from user metadata and is trimmed', () => {
  assert.equal(displayName(user('  Asha Verma ')), 'Asha Verma');
});

test('A18: a missing, blank or non-text name falls back safely', () => {
  for (const u of [user(undefined), user(''), user('   '), user(42), user({ a: 1 }), user(null), { email: 'a@b.co' }, { user_metadata: null }]) {
    assert.equal(displayName(u), 'Name not set');
  }
});

test('A18: initials use the first and last word, in capitals', () => {
  assert.equal(initialsFor(user('Asha Verma')), 'AV');
  assert.equal(initialsFor(user('asha kumari verma')), 'AV');
  assert.equal(initialsFor(user('Asha')), 'A');
  assert.equal(initialsFor(user('  mei   lin ')), 'ML');
});

test('A18: initials work for letters beyond plain ASCII', () => {
  assert.equal(initialsFor(user('Éloïse Zoë')), 'ÉZ');
  assert.equal(initialsFor(user('सानिया पाटिल')).length > 0, true);
});

test('A18: with no name the initial comes from the email, then a question mark', () => {
  assert.equal(initialsFor(user(undefined, { email: 'priya@college.edu' })), 'P');
  assert.equal(initialsFor({ user_metadata: {} }), '?');
  assert.equal(initialsFor({ email: '@college.edu', user_metadata: {} }), '?');
});

test('A18: the creation date is shown as day, month name and year (UTC)', () => {
  assert.equal(createdLabel(user('x')), '21 December 2026');
  assert.equal(createdLabel({ created_at: '2026-01-01T23:59:59.000Z' }), '1 January 2026');
});

test('A18: a missing or invalid date gives a fallback, never "Invalid Date"', () => {
  for (const created_at of [undefined, null, '', 'not a date', 12345]) {
    assert.equal(createdLabel({ created_at }), 'Not available');
  }
});

test('A18: email has a fallback', () => {
  assert.equal(emailLabel({ email: ' a@b.co ' }), 'a@b.co');
  assert.equal(emailLabel({}), 'No email on record');
  assert.equal(emailLabel({ email: '  ' }), 'No email on record');
});

test('A18: network failures are told apart from expired sessions', () => {
  assert.equal(classifyProfileError({ status: 0, name: 'AuthRetryableFetchError', message: 'Failed to fetch' }), 'network');
  assert.equal(classifyProfileError({ message: 'TypeError: Failed to fetch' }), 'network');
  assert.equal(classifyProfileError({ status: 401, code: 'bad_jwt' }), 'expired');
  assert.equal(classifyProfileError({ status: 403, code: 'session_not_found' }), 'expired');
  assert.equal(classifyProfileError({ name: 'AuthSessionMissingError', message: 'Auth session missing!', status: 400 }), 'expired');
  assert.equal(classifyProfileError({ code: 'refresh_token_not_found' }), 'expired');
});

test('A18: anything else is unknown, and a missing error is unknown too', () => {
  assert.equal(classifyProfileError({ status: 500, message: 'oops' }), 'unknown');
  assert.equal(classifyProfileError(null), 'unknown');
  assert.equal(classifyProfileError(undefined), 'unknown');
});
