# Assignment 12 — Quantity selector evidence

ADD becomes minus, count and plus once a product is in the basket. At zero it becomes ADD again.

## What changed

| Item | Detail |
| --- | --- |
| Basket rule | [`decrementItem`](../../src/context/cartLogic.ts) removes one unit. A row at count 1 is filtered out. An unknown id returns the same list. |
| Context action | `decrementQuantity(productId)` in [`CartContext.tsx`](../../src/context/CartContext.tsx), using a functional `setItems`. |
| ProductCard | Shows ADD when `getProductCount(id)` is 0, otherwise minus, count and plus. |
| One source of truth | The card reads the count from the context. It has no count state of its own. |
| Accessible labels | `Add <name>`, `Remove one <name>`, `Add one more <name>`, and `<n> in basket` for the count. |
| Narrow cards | The footer wraps. On a very narrow card the selector moves under the price instead of overflowing. |
| Navigation | The buttons are separate pressables. A tap never opens another screen. |

## Why a row at zero is removed

| Choice | Result |
| --- | --- |
| Keep a row with count 0 | It would be invisible, and it would count as a row. Totals and lists need extra checks. |
| Filter the row out | The basket only holds real selections. `ADD` returns by itself because the count is 0. |

## Acceptance cases

| Case | Result | Evidence |
| --- | --- | --- |
| ADD → 1 → plus → 2 → minus → 1 → minus → ADD | Pass | Browser test, steps `true, 1, 2, 1, true` |
| Plus five times quickly after ADD gives 6 | Pass | Browser test (5 real fast clicks) and logic test 5 |
| Decrease an unknown id: nothing changes | Pass | Logic test 3: same list, same contents |
| Navigate away and back: controls match | Pass | Browser test: `5` and `1` after switching category and back |

## Test results

| Test | Result |
| --- | --- |
| Basket logic (`npm run test:cart`) | 11 / 11 pass (5 from A11, 6 new) |
| Live browser test against Supabase | 11 / 11 pass |
| 320 px wide screen, count 12, price ₹1299 | No overflow in the card or the page |
| `npx tsc --noEmit` and `npm run lint` | Pass |

## Screenshots

| Selector on cards | 320 px wide, count 12 |
| --- | --- |
| ![Selector](../../demo/screenshots/A12-1-stepper.png) | ![Narrow](../../demo/screenshots/A12-2-narrow-layout.png) |

## Notes

- Stale closures: every update uses `setItems(previous => ...)`, so the newest list is always the starting point.
- No state is changed in place. The logic tests check that the old list is unchanged.
- The database is never written by the selector.
