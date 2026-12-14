# Assignment 9 — Live categories evidence

The Home screen now loads its categories from the Supabase project instead of a local array.

## What changed

| Item | Detail |
| --- | --- |
| SDK | `@supabase/supabase-js` |
| Client | [`utils/supabase.ts`](../../utils/supabase.ts). It reads `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`. Only the **publishable** key is used. |
| Settings | `.env.example` has blank placeholders. `.env` is ignored by git. |
| Missing or wrong settings | The client is `null` and the screen shows a readable message. The app does not crash. |
| Type | `Category` moved to [`src/types/category.ts`](../../src/types/category.ts) with `id`, `name` and `image` |
| ID handling | The database id is a number. It is converted with `String(row.id)` once, when the rows are stored. |
| Fetch | `useEffect` with an empty dependency list, so it runs once per mount. It selects `id, name, image` only. |
| Cleanup | An `active` flag is set to `false` when Home unmounts, so a late answer cannot update a closed screen. |
| Rendering | The same reusable `CategoryCard` grid, built from fetched state. There are no hard-coded cards and no silent fallback to local data. |
| Promo banners | They find their category **by name** in the loaded list, so no database id is written in the code. |

## States on the Home screen

| State | When it shows | Screenshot |
| --- | --- | --- |
| Loading | While the request is running | (seen in the test, shown briefly) |
| Data | The request returned rows | ![Live categories](../../demo/screenshots/A9-1-live-categories.png) |
| Request error | The server or network failed | ![Load error](../../demo/screenshots/A9-2-load-error.png) |
| Empty catalogue | The request worked but returned no rows | ![Empty](../../demo/screenshots/A9-3-empty-catalogue.png) |
| Missing settings | The `.env` values are blank | ![Missing settings](../../demo/screenshots/A9-4-missing-config.png) |

A network failure shows: "We could not reach the server. Check your internet connection and open the app again."

## Test run

The app ran in a phone-size browser (390 × 844) against the real Supabase project. The empty and error cases use a controlled response: the browser answers the category request with an empty list or an HTTP 500, and the database is not touched. The missing-settings case uses a second app instance started with blank values.

| # | Check | Result |
| --- | --- | --- |
| 1 | Home shows all 6 categories from the database | Pass |
| 2 | No loading or error text once the data has arrived | Pass |
| 3 | Search preview still works | Pass |
| 4 | The clear (✕) button empties the search | Pass |
| 5 | Tapping a category opens `/category/<database id>` (for example `/category/4`) | Pass |
| 6 | The category screen finds it | Pass |
| 7 | Back returns to Home with the categories | Pass |
| 8 | A promo banner is shown, found by category name | Pass |
| 9 | The promo opens the right category (`/category/2`) | Pass |
| 10 | No page errors on the live run | Pass |
| 11 | Loading state shows while the request is slow | Pass |
| 12 | An empty catalogue shows its own message | Pass |
| 13 | An HTTP 500 shows a readable error | Pass |
| 14 | A network failure shows a friendly error, not a crash | Pass |
| 15 | Missing settings show a readable error | Pass |
| 16 | Missing settings do not crash the page | Pass |

**16 of 16 passed.** `npx tsc --noEmit` and `npm run lint` also pass.

## Known limitation at this milestone

The category screen still shows its Assignment 5 local products. To keep it working, the local categories and products use the real database ids (`2` to `7`) as strings. Assignment 10 removes the local catalogue and loads products from Supabase.

## Edit a category in the database

Home reads the rows again each time it opens. To see a change, edit a category name or image in the Supabase Table Editor, then reload the app. The new value shows without any change to the source code.

## Secrets

No secret key or `.env` file is committed. The only key in the app is the publishable key.
