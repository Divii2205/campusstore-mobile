// Development tests for the basket rules. Run with: npm run test:cart
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { addItem, countFor } from '../src/context/cartLogic.ts';

const notebook = { id: '10', name: 'Ruled Spiral Notebook', image: '', category_id: '2', quantity: 'A5 · 200 pages', price: 50 };
const otherNotebook = { ...notebook, id: '99' }; // same display name, different id
const pen = { id: '11', name: 'Smooth-Flow Gel Pens', image: '', category_id: '2', quantity: 'Pack of 5', price: 30 };

test('A11: adding the same product twice gives one row with count 2', () => {
  const once = addItem([], notebook);
  const twice = addItem(once, notebook);
  assert.equal(twice.length, 1);
  assert.equal(twice[0].count, 2);
});

test('A11: the same name with a different id is a separate row', () => {
  const items = addItem(addItem([], notebook), otherNotebook);
  assert.equal(items.length, 2);
  assert.deepEqual(items.map((i) => i.count), [1, 1]);
});

test('A11: adding never changes the old list or the old rows', () => {
  const first = addItem([], notebook);
  const frozen = JSON.stringify(first);
  const second = addItem(first, notebook);
  assert.equal(JSON.stringify(first), frozen);
  assert.notEqual(first, second);
  assert.notEqual(first[0], second[0]);
});

test('A11: countFor is 0 for a product that is not in the basket', () => {
  assert.equal(countFor([], '10'), 0);
  assert.equal(countFor(addItem([], pen), '10'), 0);
  assert.equal(countFor(addItem([], pen), '11'), 1);
});

test('A11: the pack size label is never touched by the count', () => {
  const items = addItem(addItem([], notebook), notebook);
  assert.equal(items[0].product.quantity, 'A5 · 200 pages');
});
