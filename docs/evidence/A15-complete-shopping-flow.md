# Assignment 15 — Complete and harden the shopping flow evidence

The shopping flow was tested end to end, and the regression matrix found two real problems. Both are fixed.

## Bugs found and fixed

| | Found | Fix |
| --- | --- | --- |
| **1. Stale price in the basket** (state bug) | A cart row kept a copy of the product from the moment it was first added. After the catalogue price changed from ₹85 to ₹95 and the category was opened again, the card said **₹95** but the bar said **1 item · ₹85.00**. After one more add the bar said **2 items · ₹170.00**, but the card price made it ₹190.00. | `addItem` now stores the product as it is now. A new `refreshItems` rule and `syncProducts` action update rows after every category load. Counts never change. |
| **2. Tiny Remove target** (accessibility) | The cart row's **Remove** was only a line of text, shorter than 24 px. | It is now a real button, at least 32 px tall with extra padding. All stepper buttons got an 8 px `hitSlop`, so every tap area is about 46 px. |

How it was reproduced: the test changes the price in the network response only (the database is never touched). The "before" output is below.

| Check | Before the fix | After the fix |
| --- | --- | --- |
| R9: right after reload, bar price equals card price | ❌ `1 item · ₹85.00` (card ₹95) | ✅ `1 item · ₹95.00` |
| R9: after one more add, bar uses the card price | ❌ `2 items · ₹170.00` | ✅ `2 items · ₹190.00` |
| R7: no control smaller than 24 × 24 px | ❌ `Delete Ruled Spiral Notebook from cart` | ✅ none |
| Matrix total | 27 / 30 | **30 / 30** |

Logic tests for the fix: five new tests in `tests/cart-logic.test.mjs` (26 in total).

## Regression matrix (live, against Supabase)

| ID | What was checked | Result |
| --- | --- | --- |
| R1 | Browse, add three products from three categories, adjust, open the cart, remove a row, come back | ✅ |
| R2 | Card, context, floating bar and cart screen agree on count and total, also after Back | ✅ |
| R3 | An empty cart shows no summary. Re-adding after clear works. | ✅ |
| R4 | Valid empty category, failed request, offline and unknown id each show a different message. No mock products appear. | ✅ |
| R5 | No POST, PATCH, PUT or DELETE request was sent to the database. A reload empties the in-memory basket. | ✅ |
| R6 | 1, 2, 3, 4 and 5 products: all cards the same width, with a selector showing | ✅ |
| R7 | 27 controls on Home, a category and the cart: every one has an accessible name. None smaller than 24 × 24 px. | ✅ |
| R8 | Count 150 on a 320 px screen: no overflow. Total is exact (`₹97500.00`). | ✅ |
| R9 | Catalogue price changes between two adds | ✅ (was ❌) |
| R10 | Five quick plus taps after ADD give 6 | ✅ |
| R11 | No duplicate list key warnings and no page errors | ✅ |

The A13 and A14 browser tests were run again after the fix. A14 passes 19 / 19. In A13 one check, "the cart route shows the same totals", can no longer pass, because that check looked at the small placeholder that A14 replaced. The full cart screen is covered by the A14 test.

## Acceptance cases

| Case | Result |
| --- | --- |
| Add from two categories: all four surfaces agree | ✅ R1 and R2 |
| Empty cart shows no summary. Re-adding after clear works. | ✅ R3 |
| Valid empty catalogue and failed request have different messages | ✅ R4 |
| Reload resets the in-memory basket. The database is not changed. | ✅ R5 |

## Other requirements

| Requirement | Where |
| --- | --- |
| One provider above the routes | `CartProvider` wraps the root `Stack` in `src/app/_layout.tsx` |
| Trace one product ID through the card, context, bar and cart | [docs/CART.md](../CART.md), "Who reads the basket" |
| State shape, action contracts, derived totals, reset reason | [docs/CART.md](../CART.md) |
| Package quantity versus selected count | [docs/CART.md](../CART.md), first table |
| `npx tsc --noEmit` | Pass |
| `npm run lint` | Pass |
| Run on Expo | Web preview, phone-size window. No phone or emulator was available. |

## Screenshots

| Three products from three categories | Empty category and failed request, side by side |
| --- | --- |
| ![Cart with three products](../../demo/screenshots/A15-1-cart-three-products.png) | ![Empty versus error](../../demo/screenshots/A15-2-empty-vs-error.png) |

## Not tested

- Phone and emulator behaviour, including real safe-area insets and the native tab bar.
- The basket is lost on restart on purpose. Nothing was done about that.
