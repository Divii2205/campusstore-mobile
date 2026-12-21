// Development tests for the basket rules. Run with: npm run test:cart
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { addItem, countFor, decrementItem, refreshItems, removeItem, totalAmount, totalItems } from '../src/context/cartLogic.ts';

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

test('A12: ADD -> plus -> minus -> minus ends with no row', () => {
  let items = addItem([], notebook);          // 1
  items = addItem(items, notebook);            // 2
  items = decrementItem(items, '10');          // 1
  assert.equal(countFor(items, '10'), 1);
  items = decrementItem(items, '10');          // 0 -> removed
  assert.equal(items.length, 0);
  assert.equal(countFor(items, '10'), 0);
});

test('A12: a row that reaches zero is removed, not kept as a zero-count record', () => {
  const items = decrementItem(addItem(addItem([], notebook), pen), '10');
  assert.deepEqual(items.map((i) => i.product.id), ['11']);
  assert.ok(items.every((i) => i.count > 0));
});

test('A12: decreasing an unknown id changes nothing', () => {
  const before = addItem(addItem([], notebook), pen);
  const snapshot = JSON.stringify(before);
  const after = decrementItem(before, 'does-not-exist');
  assert.equal(after, before);                 // same list, nothing rebuilt
  assert.equal(JSON.stringify(after), snapshot);
});

test('A12: decreasing one row leaves the others untouched', () => {
  const before = addItem(addItem(addItem([], notebook), notebook), pen);
  const after = decrementItem(before, '10');
  assert.equal(countFor(after, '10'), 1);
  assert.equal(countFor(after, '11'), 1);
  assert.equal(after[1], before[1]);           // the pen row is the very same object
});

test('A12: five rapid functional updates after the first add give 6', () => {
  // Each update starts from the newest list, as setItems(previous => ...) does.
  let state = addItem([], notebook);
  const updates = Array.from({ length: 5 }, () => (previous) => addItem(previous, notebook));
  for (const update of updates) state = update(state);
  assert.equal(countFor(state, '10'), 6);
});

test('A12: decrement never changes the old list', () => {
  const before = addItem(addItem([], notebook), notebook);
  const snapshot = JSON.stringify(before);
  decrementItem(before, '10');
  assert.equal(JSON.stringify(before), snapshot);
});

test('A13: two ₹50 notebooks and one ₹30 pen are 3 items and ₹130.00', () => {
  const items = addItem(addItem(addItem([], notebook), notebook), pen);
  assert.equal(items.length, 2);               // two rows
  assert.equal(totalItems(items), 3);          // three units
  assert.equal(totalAmount(items).toFixed(2), '130.00');
});

test('A13: decreasing the notebook once gives 2 items and ₹80.00', () => {
  const items = decrementItem(addItem(addItem(addItem([], notebook), notebook), pen), '10');
  assert.equal(totalItems(items), 2);
  assert.equal(totalAmount(items).toFixed(2), '80.00');
});

test('A13: an empty basket has no items and a zero amount', () => {
  assert.equal(totalItems([]), 0);
  assert.equal(totalAmount([]), 0);
  assert.equal(totalAmount([]).toFixed(2), '0.00');
});

test('A13: removing every unit empties both totals', () => {
  let items = addItem(addItem([], notebook), notebook);
  items = decrementItem(decrementItem(items, '10'), '10');
  assert.equal(totalItems(items), 0);
  assert.equal(totalAmount(items), 0);
});

test('A13: totals follow the list, so there is no second copy to go out of date', () => {
  const a = addItem([], notebook);
  const b = addItem(a, pen);
  assert.equal(totalItems(a), 1);
  assert.equal(totalItems(b), 2);
  assert.equal(totalAmount(a), 50);            // the old list still gives its old total
  assert.equal(totalAmount(b), 80);
});

const lamp = { id: '12', name: 'LED Study Lamp', image: '', category_id: '4', quantity: '3 brightness modes', price: 25 };

test('A14: a ₹80 row with 2 units and a ₹25 row with 3 units give 5 units, 2 rows and ₹235.00', () => {
  const bottle = { id: '13', name: 'Steel Bottle', image: '', category_id: '5', quantity: '750 ml', price: 80 };
  let items = [];
  for (let i = 0; i < 2; i++) items = addItem(items, bottle);
  for (let i = 0; i < 3; i++) items = addItem(items, lamp);
  assert.equal(items.length, 2);
  assert.equal(totalItems(items), 5);
  assert.equal(totalAmount(items).toFixed(2), '235.00');
});

test('A14: removing the ₹80 row leaves ₹75.00 and keeps the other row', () => {
  const bottle = { id: '13', name: 'Steel Bottle', image: '', category_id: '5', quantity: '750 ml', price: 80 };
  let items = [];
  for (let i = 0; i < 2; i++) items = addItem(items, bottle);
  for (let i = 0; i < 3; i++) items = addItem(items, lamp);
  const after = removeItem(items, '13');
  assert.equal(totalAmount(after).toFixed(2), '75.00');
  assert.deepEqual(after.map((i) => i.product.id), ['12']);
  assert.equal(after[0], items[1]);              // the lamp row is the very same object
});

test('A14: removing an unknown id changes nothing', () => {
  const items = addItem([], lamp);
  assert.equal(removeItem(items, 'nope'), items);
});

test('A14: removing a row never changes the old list', () => {
  const items = addItem(addItem([], lamp), notebook);
  const snapshot = JSON.stringify(items);
  removeItem(items, '12');
  assert.equal(JSON.stringify(items), snapshot);
});

test('A14: clearing is an empty list with zero totals and ADD for every product', () => {
  const cleared = [];
  assert.equal(totalItems(cleared), 0);
  assert.equal(totalAmount(cleared), 0);
  assert.equal(countFor(cleared, '12'), 0);
});

test('A15: refreshItems updates the price of a row without changing its count', () => {
  const items = addItem(addItem([], notebook), notebook);          // 2 x ₹50
  const dearer = { ...notebook, price: 60 };
  const after = refreshItems(items, [dearer]);
  assert.equal(after[0].product.price, 60);
  assert.equal(after[0].count, 2);
  assert.equal(totalAmount(after), 120);
});

test('A15: refreshItems returns the same list when nothing changed', () => {
  const items = addItem([], notebook);
  assert.equal(refreshItems(items, [{ ...notebook }]), items);
  assert.equal(refreshItems(items, []), items);
  const empty = [];
  assert.equal(refreshItems(empty, [notebook]), empty);
});

test('A15: refreshItems ignores products that are not in the basket and keeps other rows', () => {
  const items = addItem(addItem([], notebook), pen);
  const after = refreshItems(items, [{ ...pen, price: 35 }, { ...lamp, price: 1 }]);
  assert.equal(after.length, 2);
  assert.equal(after[0], items[0]);                 // the notebook row is untouched
  assert.equal(after[1].product.price, 35);
  assert.equal(countFor(after, '12'), 0);           // the lamp was never added
});

test('A15: refreshItems never changes the old list', () => {
  const items = addItem([], notebook);
  const snapshot = JSON.stringify(items);
  refreshItems(items, [{ ...notebook, price: 99 }]);
  assert.equal(JSON.stringify(items), snapshot);
});

test('A15: adding again uses the product as it is now (price seen on the card)', () => {
  const once = addItem([], notebook);                          // ₹50
  const twice = addItem(once, { ...notebook, price: 60 });     // the card now says ₹60
  assert.equal(twice[0].count, 2);
  assert.equal(twice[0].product.price, 60);
  assert.equal(totalAmount(twice), 120);
});
