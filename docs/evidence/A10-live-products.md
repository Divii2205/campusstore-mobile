# Assignment 10 — Live product catalogue evidence

Every category and product on screen now comes from Supabase. The local catalogue files are gone.

## What changed

| Item | Detail |
| --- | --- |
| Product type | [`src/types/product.ts`](../../src/types/product.ts): `id`, `name`, `image`, `category_id`, `quantity` and a numeric `price`. `categoryId` was renamed to `category_id` everywhere. |
| Category screen | [`src/app/category/[id].tsx`](../../src/app/category/%5Bid%5D.tsx) reads the route id and asks Supabase for the category and its products. |
| Category request | `.from('category').select('id, name, image').eq('id', id).maybeSingle()`. `maybeSingle` returns `null` for an unknown id instead of an error. |
| Product request | `.from('products').select(...).eq('category_id', id).order('id')`. The database does the filtering. |
| Two requests together | `Promise.all([categoryRequest, productsRequest])`, because neither needs the other. |
| New id | The effect depends on `[id]`, so it runs again when the route id changes. |
| Stale data | Each answer is tagged with the id it was asked for. An answer for an old id is never shown under a new one. A closed screen ignores a late answer. |
| ID and price | Ids become strings and `price` becomes a number when the rows are stored. |
| Odd counts | A layout-only empty cell is added to the grid. It is never a database row. The header count uses the real product count. |
| Removed | `src/data/categories.ts` and `src/data/products.ts` are deleted. Nothing in the app imports them. |
| Home | The "Campus bestsellers" strip was removed, because it used the local product list. |
| ADD | Still shows a product-specific "cart coming soon" alert. Nothing is written to the database. |

## The five views

The category screen shows one of five different views. They never look alike.

| View | When | Screenshot |
| --- | --- | --- |
| Loading | The requests are still running | (checked in the test) |
| Products | The category exists and has products | ![Products](../../demo/screenshots/A10-1-category-products.png) |
| Valid empty category | The category exists and has no products | ![Empty category](../../demo/screenshots/A10-5-empty-category.png) |
| Category not found | The id is a number that matches no category, or is not a number at all | ![Not found](../../demo/screenshots/A10-3-not-found.png) |
| Request error | The server or network failed | ![Request error](../../demo/screenshots/A10-4-request-error.png) |

An odd number of products keeps every card the same width:

![Odd-count grid](../../demo/screenshots/A10-2-odd-count-grid.png)

## Test run

The app ran in a phone-size browser (390 × 844) against the real Supabase project. The test reads the database itself and compares it with what the screen shows. The request-error and slow-response cases use a controlled response, so the database is not touched.

| # | Check | Result |
| --- | --- | --- |
| 1 to 12 | For each of the 6 categories: the screen shows exactly its own products and no others, and the header count equals the real product count | Pass |
| 13 | A valid empty category (*Exam Kits*) shows "Restocking soon" | Pass |
| 14 | Every products request is filtered on the server by `category_id=eq.<id>` | Pass |
| 15 | Odd-count grid (*Stationery*, 3 cards): all cards are 148 px wide | Pass |
| 16 | Even-count grid (*Study Gear*, 4 cards): all cards are 148 px wide | Pass |
| 17 | The product added by hand in the Table Editor (*Highlighter Set*) is visible. It is in no source file. | Pass |
| 18 | An unknown numeric id (`/category/9999`) shows "Category not found" | Pass |
| 19 | A non-numeric id (`/category/abc`) also shows "Category not found" | Pass |
| 20 | Home → *Stationery* opens its products | Pass |
| 21 | A category chip switches to *Snacks & Treats* with no *Stationery* product left over | Pass |
| 22 | Back after a chip switch works with no error | Pass |
| 23 | Home search preview still works | Pass |
| 24 | The local bestsellers strip is gone | Pass |
| 25 | The Explore tab opens | Pass |
| 26 | No page errors during the main run | Pass |
| 27 | A failed products request shows a request error, not "empty" and not "404" | Pass |
| 28 | The loading view shows while products are on the way | Pass |
| 29 | A slow answer for a screen the user already left does not change the next screen | Pass |

**29 of 29 passed.** `npx tsc --noEmit` and `npm run lint` also pass.

## Update a product, then reopen its category

The product list is read from the database every time a category opens, so a change in Supabase shows up without a code change. Two real cases are already in the data:

- *Highlighter Set* was added in the Table Editor after the seed. It shows in *Study Gear* and is in no source file.
- The *Ruled Spiral Notebook* image was changed by the targeted update in Assignment 7. The app shows the new image.

To try it yourself, change a product's name, price or image in the Table Editor, then reopen its category.

## Known limitations

| Limitation | Detail |
| --- | --- |
| Image links | Product photos are Unsplash links. If the network is down or a link stops working, the card shows the item's initial instead. The data and the layout are not affected. |
| First load | The first screen waits for the network. A slow connection shows the loading view for longer. |
| Retries | When the network is down, the request library retries a few times before the error appears, which takes a few seconds. |
| ADD button | `Alert` does nothing on the web preview. The product-specific alert needs a phone or emulator to be seen. |
| Chips | The category chips are loaded separately. If that request fails, the chips are hidden and everything else still works. |

## Secrets

No secret key or `.env` file is committed. The app uses the publishable key only.
