// Development tests for the token-refresh lifecycle. Run with: npm test
// Fake AppState and fake auth objects stand in for a phone.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { bindAutoRefresh } from '../src/auth/autoRefresh.ts';
import { describeSignOutError, interpretSignOut, SIGNED_OUT_HERE_NOTICE } from '../src/auth/authMessages.ts';

function fakes(initial) {
  const calls = [];
  const listeners = new Set();
  let removed = 0;
  const appState = {
    currentState: initial,
    addEventListener: (type, listener) => {
      assert.equal(type, 'change');
      listeners.add(listener);
      return { remove: () => { listeners.delete(listener); removed += 1; } };
    },
  };
  const auth = { startAutoRefresh: () => { calls.push('start'); }, stopAutoRefresh: () => { calls.push('stop'); } };
  const emit = (state) => [...listeners].forEach((l) => l(state));
  return { appState, auth, calls, listeners, emit, removed: () => removed };
}

test('A19: refresh starts when the app is on screen at launch', () => {
  const f = fakes('active');
  bindAutoRefresh(f.appState, f.auth);
  assert.deepEqual(f.calls, ['start']);
});

test('A19: an unknown starting state counts as on screen', () => {
  for (const initial of [null, undefined]) {
    const f = fakes(initial);
    bindAutoRefresh(f.appState, f.auth);
    assert.deepEqual(f.calls, ['start']);
  }
});

test('A19: refresh stops in the background and starts again in front', () => {
  const f = fakes('active');
  bindAutoRefresh(f.appState, f.auth);
  f.emit('background');
  f.emit('active');
  f.emit('inactive');
  f.emit('active');
  assert.deepEqual(f.calls, ['start', 'stop', 'start', 'stop', 'start']);
});

test('A19: cleanup removes the listener exactly once and stops the refresh', () => {
  const f = fakes('active');
  const cleanup = bindAutoRefresh(f.appState, f.auth);
  assert.equal(f.listeners.size, 1);
  cleanup();
  assert.equal(f.listeners.size, 0);
  assert.equal(f.removed(), 1);
  assert.equal(f.calls.at(-1), 'stop');
});

test('A19: after cleanup, app state changes do nothing', () => {
  const f = fakes('active');
  const cleanup = bindAutoRefresh(f.appState, f.auth);
  cleanup();
  const before = f.calls.length;
  f.emit('active');
  f.emit('background');
  assert.equal(f.calls.length, before);
});

test('A19: a sign-out failure says the shopper is STILL signed in', () => {
  assert.match(describeSignOutError({ status: 0, name: 'AuthRetryableFetchError', message: 'Failed to fetch' }), /still signed in/);
  assert.match(describeSignOutError({ message: 'Failed to fetch' }), /Could not reach the server/);
  assert.match(describeSignOutError({ status: 500, message: 'boom' }), /still signed in/);
  assert.match(describeSignOutError(null), /still signed in/);
});

test('A19: sign-out messages never claim success or repeat details', () => {
  for (const e of [null, { status: 0 }, { message: 'secret detail a@b.co' }]) {
    const m = describeSignOutError(e);
    assert.doesNotMatch(m, /signed out\b(?! so)/i);
    assert.doesNotMatch(m, /a@b\.co|secret/);
  }
});

test('A19: no error means a clean sign-out', () => {
  assert.deepEqual(interpretSignOut(null, false), { kind: 'signed-out' });
});

test('A19: an error with the session still stored is a real failure (still signed in)', () => {
  const r = interpretSignOut({ message: 'storage failure' }, true);
  assert.equal(r.kind, 'failed');
  assert.match(r.message, /still signed in/);
});

test('A19: an error with the session gone means signed out here, server not told', () => {
  const r = interpretSignOut({ status: 0, name: 'AuthRetryableFetchError', message: 'Failed to fetch' }, false);
  assert.equal(r.kind, 'signed-out-here');
  assert.equal(r.message, SIGNED_OUT_HERE_NOTICE);
  assert.doesNotMatch(r.message, /still signed in/);
});

test('A19: the signed-out-here notice is honest about the server', () => {
  assert.match(SIGNED_OUT_HERE_NOTICE, /signed out on this device/);
  assert.match(SIGNED_OUT_HERE_NOTICE, /could not reach the server/);
});
