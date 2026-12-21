# Assignment 14 — Interactive cart screen evidence

The `/cart` placeholder is now a full screen. It reads the same basket as the cards and the floating bar.

## What changed

| Item | Detail |
| --- | --- |
| Remove and clear rules | [`removeItem`](../../src/context/cartLogic.ts) filters a row out. `clearCart` sets an empty list. Both live in the provider: `removeFromCart(productId)` and `clearCart()`. |
| Cart list | [`src/app/cart.tsx`](../../src/app/cart.tsx): a `FlatList` of unique rows, `keyExtractor` is the product id. |
| Row component | [`CartRow`](../../src/components/CartRow.tsx) gets one `CartItem` and callbacks. It shows image, name, pack size, unit price, selected count and line total. |
| Plus and minus | They call the existing `addToCart` and `decrementQuantity`. No new counting code. |
| Footer | Total amount, number of items and number of products. All from `totalItems`, `totalAmount` and `items.length`. |
| Clear confirmation | **Clear Cart** shows "Clear all items?" with Cancel and Clear Cart. It is an in-app panel, so it works on web and on phones. |
| Empty view | "Your cart is empty" and **Start Shopping**. No total and no checkout button. |
| Start Shopping | `router.dismissTo('/')` returns to Home. |

## Single source of truth

| Surface | Where its numbers come from |
| --- | --- |
| Product card count | `getProductCount(id)` from the context |
| Floating bar | `totalItems` and `totalAmount` from the context |
| Cart rows and footer | `items`, `totalItems` and `totalAmount` from the context |

Nothing is copied into screen state. The only local state is `confirmingClear`, which is just whether the question is open.

## Acceptance cases

The brief uses example prices (₹80 and ₹25). The checks use real catalogue prices: notebook ₹85 × 2 and pens ₹50 × 3.

| Case | Result | Observed |
| --- | --- | --- |
| Two rows, 5 units, correct total | Pass | `5 items · 2 products` and `₹320.00` (170 + 150) |
| Remove the notebook row: the pen row stays | Pass | Only the pen row is left, `₹150.00` |
| Cancel Clear Cart: no change | Pass | Same row and total after Cancel |
| Confirm Clear Cart: empty screen, no totals, no bar | Pass | Empty view, no `₹` text, no `Total`, no checkout text |
| Cleared products show ADD again | Pass | ADD on the notebook and the pen |
| Cards, bar and cart agree after Back | Pass | Raised the count to 3 in the cart. After Back the card showed 3 and the bar `3 items ₹255.00`. |
| Minus down to zero in the cart | Pass | The empty view appears |
| No duplicate list keys | Pass | No key warnings in the browser console |

## Test results

| Test | Result |
| --- | --- |
| Basket logic (`npm run test:cart`) | 21 / 21 pass (5 new) |
| Live browser test against Supabase | 19 / 19 pass |
| `npx tsc --noEmit` and `npm run lint` | Pass |

## Screenshots

| Cart with two rows | Empty cart |
| --- | --- |
| ![Cart](../../demo/screenshots/A14-1-cart-screen.png) | ![Empty cart](../../demo/screenshots/A14-2-empty-cart.png) |

Extra: [the clear confirmation](../../demo/screenshots/A14-3-clear-confirm.png).

## Notes

- Removal logic is in the provider. `CartRow` has no copy of it.
- There is no checkout, payment or order. They are out of scope.
- The alert dialog was not used, because it does nothing on web. The in-app panel is the same on every platform.
