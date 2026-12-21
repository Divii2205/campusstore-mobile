# Assignment 11 — Shared cart foundation evidence

The basket now belongs to the whole app. ADD puts a product in it. The basket lives in memory only.

## What changed

| Item | Detail |
| --- | --- |
| Cart type | [`src/types/cart.ts`](../../src/types/cart.ts): `CartItem` has `product: Product` and `count: number`. |
| Basket rules | [`src/context/cartLogic.ts`](../../src/context/cartLogic.ts): plain functions `addItem` and `countFor`. They never change the old list. |
| Context | [`src/context/CartContext.tsx`](../../src/context/CartContext.tsx): `CartProvider`, `useCart`, `addToCart(product)` and `getProductCount(productId)`. |
| Provider position | `CartProvider` wraps the root `Stack` once in [`src/app/_layout.tsx`](../../src/app/_layout.tsx). It sits above every screen. |
| ProductCard | ADD now calls `addToCart`. The old "coming soon" alert is gone. The card still gets its data from the live catalogue. |
| Test readout | The category screen shows `Cart (test): N rows · N items`. It is temporary and is replaced by the floating bar in A13. |
| Dev tests | [`tests/cart-logic.test.mjs`](../../tests/cart-logic.test.mjs), run with `npm run test:cart`. |

## Two different numbers

| Name | Meaning | Example |
| --- | --- | --- |
| `product.quantity` | The pack size label from the database | `Pack of 5`, `500 ml` |
| `CartItem.count` | How many the shopper selected | `2` |

They are stored in different places and never mixed.

## How the add works

| Step | What happens |
| --- | --- |
| 1 | `addToCart(product)` calls `setItems(previous => addItem(previous, product))`. |
| 2 | `addItem` uses `some` to look for the product **id**. |
| 3 | Not found: it returns `[...items, { product, count: 1 }]`. |
| 4 | Found: it returns `items.map(...)` with a new object for that row and `count + 1`. |
| 5 | The old list and old rows are not changed. |

The functional form (`previous => ...`) always starts from the latest list, so fast taps do not lose a count.

## Acceptance cases

| Case | Result | How it was checked |
| --- | --- | --- |
| Add a notebook twice: one row, count 2 | Pass | Browser test: `1 row · 2 items`. Logic test 1. |
| Same display name, different id: two rows | Pass | Browser test with a second "Ruled Spiral Notebook" (id 9001) added to the network response only. The database was not touched. Logic test 2. |
| Move across categories and back: count stays | Pass | Browser test with in-app navigation: `2 rows · 2 items` after returning. |
| No context error, empty start | Pass | `0 rows · 0 items` on a fresh load. No page errors on all 6 categories. |

## Test results

| Test | Result |
| --- | --- |
| Basket logic (`npm run test:cart`) | 5 / 5 pass |
| Live browser test against Supabase | 11 / 11 pass |
| `npx tsc --noEmit` | Pass |
| `npm run lint` | Pass |

## Screenshots

| Add twice: one row, two items | Across categories |
| --- | --- |
| ![Add twice](../../demo/screenshots/A11-1-add-twice.png) | ![Across categories](../../demo/screenshots/A11-2-across-categories.png) |

## Notes

- The basket resets when the page is reloaded or the app is closed. This is expected at this stage.
- Nothing is written to the database by cart actions.
- On a phone the same code runs. Only the web preview was used for the browser test.
