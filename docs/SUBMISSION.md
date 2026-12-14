# Submission Record

Every milestone is submitted with the five items the course requires:

1. Repository URL
2. A tag or commit link
3. Two screenshots
4. A 30–60 second demo video
5. A brief change summary

**Repository:** https://github.com/Divii2205/campusstore-mobile

> **Before submitting:** push `main` and all tags (`git push -u origin main --tags`). The demo videos are in `demo/videos/` and the screenshots are in `demo/screenshots/`.

---

## Assignment 1 — Static Home shell

| Item | Value |
| --- | --- |
| Tag | [`assignment-1`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-1) |
| Screenshots | [Home](../demo/screenshots/A1-1-home.png) · [Search input](../demo/screenshots/A1-2-search-input.png) |
| Demo (30–60 s) | [demo/videos/A1-static-home-shell.mp4](../demo/videos/A1-static-home-shell.mp4) |

**Change summary:** Replaced the Expo starter with the CampusStore Home screen. It has a header with the app name, tagline and campus location in a horizontal Flexbox row, a search `TextInput` with a clear placeholder, and a `ScrollView` with the *Shop by Category* introduction. All styles use `StyleSheet.create` inside a safe-area layout.

**Demo script:** Launch the app → show the header and location row → scroll the page → tap into the search field.

## Assignment 2 — Interactive Home and categories

| Item | Value |
| --- | --- |
| Tag | [`assignment-2`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-2) |
| Screenshots | [Search preview](../demo/screenshots/A2-1-search-preview.png) · [Category grid](../demo/screenshots/A2-2-category-grid.png) |
| Demo (30–60 s) | [demo/videos/A2-interactive-home.mp4](../demo/videos/A2-interactive-home.mp4) |

**Change summary:** Added a controlled search (`useState`, `value`/`onChangeText`) with a conditional Clear button and a preview of the trimmed query. Added a typed `Category` model in `src/data/categories.ts`, and a reusable `CategoryCard` (with `onPress` callback) rendered in a `flexWrap` grid with `categories.map`. Tapping a card shows an alert with its name.

**Demo script:** Type a query → show the preview → tap Clear → tap two different categories to show the matching alerts.

## Assignment 3 — Category navigation

| Item | Value |
| --- | --- |
| Tag | [`assignment-3`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-3) |
| Screenshots | [Category detail](../demo/screenshots/A3-1-category-detail.png) · [Category not found](../demo/screenshots/A3-2-category-not-found.png) |
| Demo (30–60 s) | [demo/videos/A3-category-navigation.mp4](../demo/videos/A3-category-navigation.mp4) |

**Change summary:**
- Added a root `Stack` with a `(tabs)` group for Home and Explore.
- Added one dynamic `category/[id].tsx` screen, opened with `router.push`. It reads a typed `useLocalSearchParams` and looks up the category with `categories.find`.
- The header title is `category?.name ?? 'Category'`.
- `/category/999` shows *Category not found*.

**Demo script:** Tap a category → show the title → go back → open another category → switch tabs → show the invalid-id screen.

## Assignment 4 — Products and reusable cards

| Item | Value |
| --- | --- |
| Tag | [`assignment-4`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-4) |
| Screenshots | [Study Gear products](../demo/screenshots/A4-1-filtered-products.png) · [Snacks products](../demo/screenshots/A4-2-snacks-products.png) |
| Demo (30–60 s) | [demo/videos/A4-products.mp4](../demo/videos/A4-products.mp4) |

**Change summary:** Added a typed `Product` model with 15 products linked by `categoryId` (at least 2 in each of 5 categories). Added a reusable `ProductCard` with a typed `onAdd` callback that shows the image, name, pack size, `₹` price and **ADD**. Category screens list `products.filter(...)` results with ScrollView + `map`. **ADD** shows a product-specific "cart coming soon" alert.

**Demo script:** Open two categories to show that each lists only its own items → tap ADD on two products → show the unknown-category screen still works.

## Assignment 5 — Complete browsing experience

| Item | Value |
| --- | --- |
| Tag | [`assignment-5`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-5) |
| Screenshots | [FlatList catalog](../demo/screenshots/A5-1-flatlist-catalog.png) · [Empty category](../demo/screenshots/A5-2-empty-category.png) · [Not found](../demo/screenshots/A5-3-not-found.png) · [Home](../demo/screenshots/A5-4-home.png) |
| Demo (30–60 s) | [demo/videos/A5-complete-experience.mp4](../demo/videos/A5-complete-experience.mp4) |

**Change summary:**
- Replaced ScrollView + `map` with a two-column `FlatList` that uses `keyExtractor`, `numColumns` and `columnWrapperStyle`.
- Added a `ListHeaderComponent` with the title, item count and category chips.
- Added a `ListEmptyComponent` for valid empty categories, plus a separate 404 view for unknown ids.
- Delivered a product-grade UI pass: brand design system, app icon and splash, promos and bestsellers.
- Added the full documentation (README, CHANGELOG, QA plan).

**Demo script:** Home → search and clear → promo banner → category grid → catalog (2 columns) → chip switch → ADD → *Exam Kits* empty state → `/category/999` → back → Explore tab.

---

# Week 3 — Backend and live catalogue

Assignments 6 to 10 move the catalogue from local arrays to a Supabase (PostgreSQL) backend. Each one needs the same five items as above, plus test evidence in [`docs/evidence/`](evidence/).

## Assignment 6 — Database schema

| Item | Value |
| --- | --- |
| Tag | [`assignment-6`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-6) |
| Screenshots | [Table Editor with RLS](../demo/screenshots/A6-1-tables.png) · [Constraints in the database](../demo/screenshots/A6-2-checks.png) |
| Demo (30–60 s) | _add link_ |
| Test evidence | [docs/evidence/A6-schema.md](evidence/A6-schema.md) |

**Change summary:** Created a Supabase project and the `category` and `products` tables with generated ids, a unique category name, a nonnegative numeric price and a required foreign key (`ON DELETE RESTRICT`). Row Level Security is on for both tables, with no policies yet. The SQL is saved in `database/schema.sql`, and `database/schema-checks.sql` tries to break each rule. The app is unchanged and still uses its local arrays.

**Demo script:** Show the project in the Supabase dashboard → open Table Editor and both tables → show the RLS badge → open the SQL Editor and run the constraint query → point out the foreign key and the price check.

## Assignment 7 — Seed data and SQL exercises

| Item | Value |
| --- | --- |
| Tag | [`assignment-7`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-7) |
| Screenshots | [All categories and products](../demo/screenshots/A7-1-all-rows.png) · [Products in one category](../demo/screenshots/A7-2-category-filter.png) |
| Demo (30–60 s) | _add link_ |
| Test evidence | [docs/evidence/A7-seed-and-queries.md](evidence/A7-seed-and-queries.md) |

**Change summary:** Loaded the original campus catalogue into Supabase with `database/seed.sql`: 6 categories and 15 products, each with a numeric price, a pack-size label and an HTTPS photo. Products find their category by name, so no id is assumed, and the script can run twice without duplicates. Four categories have 3 products, which gives odd counts for the grid. *Exam Kits* is empty on purpose. One product was added by hand in the Table Editor. `database/queries.sql` holds the 7 exercises (list, filter, search, price filter and sort, join, count with a `LEFT JOIN`, and a targeted update of one image). The app is unchanged.

**Demo script:** Show the seeded tables → add a product in the Table Editor → run the list, filter, search and sort queries → run the count query and point out Exam Kits at 0 → run the targeted update and show that only one row changed.

## Assignment 8 — Secure Data API

| Item | Value |
| --- | --- |
| Tag | [`assignment-8`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-8) |
| Screenshots | [Public reads (200)](../demo/screenshots/A8-1-get.png) · [Guest write denied (401)](../demo/screenshots/A8-2-denied.png) |
| Demo (30–60 s) | _add link_ |
| Test evidence | [docs/evidence/A8-data-api.md](evidence/A8-data-api.md) |

**Change summary:** Made the catalogue publicly readable and not writable. `database/permissions.sql` revokes everything for `anon` and `authenticated`, grants `SELECT` only, keeps RLS on, and adds one `SELECT` policy per table. A Postman collection tests four reads and a guest PATCH. The guest PATCH is refused with `401` and the price stays the same. The write-up explains the difference between table exposure, operation privileges and row policies, and why only the publishable key is used in a client. The app is unchanged.

**Demo script:** Show the project URL and the publishable key (not the secret key) → run the four GET requests in Postman → run the PATCH and show the 401 → run the GET again to show the price is unchanged → show the grants and policies queries.

## Assignment 9 — Live categories

| Item | Value |
| --- | --- |
| Tag | [`assignment-9`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-9) |
| Screenshots | [Live categories](../demo/screenshots/A9-1-live-categories.png) · [Load error](../demo/screenshots/A9-2-load-error.png) · [Empty catalogue](../demo/screenshots/A9-3-empty-catalogue.png) · [Missing settings](../demo/screenshots/A9-4-missing-config.png) |
| Demo (30–60 s) | _add link_ |
| Test evidence | [docs/evidence/A9-live-categories.md](evidence/A9-live-categories.md) |

**Change summary:** Installed `@supabase/supabase-js` and added `utils/supabase.ts`, which reads the project URL and **publishable** key from `.env` (`.env.example` has blank placeholders, and `.env` is ignored). Moved `Category` to `src/types/category.ts` and converted database ids to strings. Home now loads categories with `useState` and `useEffect` once per mount, selects `id, name, image`, and ignores late answers after cleanup. It shows loading, error and empty states, and a readable message when the settings are missing. The reusable `CategoryCard` grid, search preview, clear button, tabs and navigation still work. **Limitation:** the category screen keeps its local products until Assignment 10, and its local ids are aligned with the database ids.

**Demo script:** Open Home and show the categories loading from Supabase → edit a category name in the Table Editor and reload to show the change → search and clear → open a category and go back → show the readable message when `.env` is blank.

