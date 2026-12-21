// Development tests for how Auth answers are read. Run with: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { describeAuthError, interpretAuthResponse } from '../src/auth/authMessages.ts';

const session = { access_token: 'x'.repeat(40) };

test('A17: a response with a real session is signed in', () => {
  assert.deepEqual(interpretAuthResponse('signin', { user: {}, session }, null), { kind: 'signed-in' });
  assert.deepEqual(interpretAuthResponse('signup', { user: { identities: [{}] }, session }, null), { kind: 'signed-in' });
});

test('A17: a user without a session is never signed in', () => {
  const out = interpretAuthResponse('signup', { user: { identities: [{}] }, session: null }, null);
  assert.equal(out.kind, 'needs-confirmation');
  assert.equal(interpretAuthResponse('signin', { user: {}, session: null }, null).kind, 'error');
});

test('A17: an empty or token-less session does not count', () => {
  for (const s of [{}, { access_token: '' }, { access_token: undefined }]) {
    assert.notEqual(interpretAuthResponse('signin', { user: {}, session: s }, null).kind, 'signed-in');
  }
  assert.equal(interpretAuthResponse('signin', null, null).kind, 'error');
});

test('A17: an error always wins, even if a session is present', () => {
  const out = interpretAuthResponse('signin', { user: {}, session }, { code: 'invalid_credentials', status: 400 });
  assert.equal(out.kind, 'error');
});

test('A17: an already-used address (user with no identities) is reported, not treated as new', () => {
  const out = interpretAuthResponse('signup', { user: { identities: [] }, session: null }, null);
  assert.equal(out.kind, 'error');
  assert.match(out.message, /already exists/);
});

test('A17: wrong password message does not blame one field', () => {
  assert.equal(describeAuthError('signin', { code: 'invalid_credentials', status: 400 }), 'The email or password is not correct.');
  assert.equal(describeAuthError('signin', { message: 'Invalid login credentials' }), 'The email or password is not correct.');
});

test('A17: network failures get a connection message', () => {
  const msg = 'Could not reach the server. Check your connection and try again.';
  assert.equal(describeAuthError('signin', { status: 0, name: 'AuthRetryableFetchError', message: 'Failed to fetch' }), msg);
  assert.equal(describeAuthError('signup', { message: 'TypeError: Failed to fetch' }), msg);
});

test('A17: known cases have their own message', () => {
  assert.match(describeAuthError('signup', { code: 'user_already_exists' }), /already exists/);
  assert.match(describeAuthError('signin', { code: 'email_not_confirmed' }), /Confirm your email/);
  assert.match(describeAuthError('signup', { code: 'weak_password' }), /too weak/);
  assert.match(describeAuthError('signup', { code: 'over_email_send_rate_limit', status: 429 }), /Too many/);
  assert.match(describeAuthError('signup', { code: 'email_address_invalid' }), /not accepted/);
  assert.match(describeAuthError('signup', { code: 'signup_disabled' }), /turned off/);
});

test('A17: unknown errors get a short message that leaks no details', () => {
  const m = describeAuthError('signup', { message: 'secret detail for a@b.co token abc', code: 'weird' });
  assert.equal(m, 'Could not create the account. Please try again.');
  assert.equal(describeAuthError('signin', { code: 'weird' }), 'Could not sign in. Please try again.');
});
