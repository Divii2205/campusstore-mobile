# Assignment 13 — Floating cart summary evidence

A bar floats above the catalogue. It shows how many units are selected and the total. It opens the cart.

## What changed

| Item | Detail |
| --- | --- |
| Derived totals | [`totalItems`](../../src/context/cartLogic.ts) adds every row's `count`. `totalAmount` adds `price × count`. Both use `reduce`. |
| No stored totals | The provider works them out from `items` with `useMemo`. There is no `useState` for totals, so they cannot go out of date. |
| Floating bar | [`FloatingCartBar`](../../src/components/FloatingCartBar.tsx) shows the count, the amount with two decimals and **View Cart**. It returns `null` when the basket is empty. |
| Where it is mounted | Home (above the tab bar) and the category screen. One reusable component. |
| Reserved space | Both lists add `CART_BAR_SPACE` as bottom padding while the bar is visible. The last product is never covered. |
| Safe area | The bar adds the bottom safe-area inset to its position. |
| Route | `View Cart` opens `/cart` with Expo Router. [`src/app/cart.tsx`](../../src/app/cart.tsx) is a small placeholder that shows the same totals. |
| Removed | The temporary `Cart (test)` readout from A11. |

## Items versus rows

| Basket | Rows | Items | Amount |
| --- | --- | --- | --- |
| 2 notebooks and 1 pen | 2 | 3 | sum of `price × count` |

Two units of one product are two items but one row.

## Acceptance cases

The brief uses example prices (₹50 notebook, ₹30 pen). The catalogue has a ₹85 notebook and ₹50 pens, so the checks use those real prices. The rule is the same.

| Case | Result | Observed |
| --- | --- | --- |
| Two notebooks and one pen show 3 items and the right total | Pass | `3 items · ₹220.00` (2 × 85 + 50) |
| Decrease the notebook once | Pass | `2 items · ₹135.00` |
| One item uses the singular label | Pass | `1 item · ₹85.00` |
| Remove all units: the bar disappears at once | Pass | No bar element is visible |
| View Cart opens the route and Back keeps the basket | Pass | `/cart` showed `2 items · ₹125.00`. Back kept the bar. |
| Last catalogue item stays reachable | Pass | At the end of the list the last card ends at y = 715 and the bar starts at y = 765 |
| Same item from two screens | Pass | Added on two categories. Home and both screens show the same bar. |
| Bar does not cover the bottom tab bar | Pass | Bar bottom y = 744, tab bar top y = 793 |

## Test results

| Test | Result |
| --- | --- |
| Basket logic (`npm run test:cart`) | 16 / 16 pass (5 new total tests) |
| Live browser test against Supabase | 15 / 15 pass |
| `npx tsc --noEmit` and `npm run lint` | Pass |

## Screenshots

| Bar on a category screen | Bar above the tab bar on Home |
| --- | --- |
| ![Bar on a category](../../demo/screenshots/A13-1-floating-bar.png) | ![Bar on Home](../../demo/screenshots/A13-2-home-bar.png) |

Extra: [the last product clear of the bar](../../demo/screenshots/A13-3-last-item-clear.png).

## Notes

- The Home bar uses the same `BottomTabInset` the screen already uses for the tab bar. On a real phone with the native tab bar, only the web preview was measured.
- Money is added as plain numbers and shown with `toFixed(2)`.
