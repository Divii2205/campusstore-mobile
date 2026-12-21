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
| Demo (30–60 s) | [demo/videos/A6-database-schema.mp4](../demo/videos/A6-database-schema.mp4) |
| Test evidence | [docs/evidence/A6-schema.md](evidence/A6-schema.md) |

**Change summary:** Created a Supabase project and the `category` and `products` tables with generated ids, a unique category name, a nonnegative numeric price and a required foreign key (`ON DELETE RESTRICT`). Row Level Security is on for both tables, with no policies yet. The SQL is saved in `database/schema.sql`, and `database/schema-checks.sql` tries to break each rule. The app is unchanged and still uses its local arrays.

**Demo script:** Title card → Supabase Table Editor with both tables and RLS on → `schema.sql` with the key rules highlighted → one-category-to-many-products diagram → constraint query in the SQL Editor → check results. Full script with times: [docs/DEMO_SCRIPT.md](DEMO_SCRIPT.md).

## Assignment 7 — Seed data and SQL exercises

| Item | Value |
| --- | --- |
| Tag | [`assignment-7`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-7) |
| Screenshots | [All categories and products](../demo/screenshots/A7-1-all-rows.png) · [Products in one category](../demo/screenshots/A7-2-category-filter.png) |
| Demo (30–60 s) | [demo/videos/A7-seed-and-queries.mp4](../demo/videos/A7-seed-and-queries.mp4) |
| Test evidence | [docs/evidence/A7-seed-and-queries.md](evidence/A7-seed-and-queries.md) |

**Change summary:** Loaded the original campus catalogue into Supabase with `database/seed.sql`: 6 categories and 15 products, each with a numeric price, a pack-size label and an HTTPS photo. Products find their category by name, so no id is assumed, and the script can run twice without duplicates. Four categories have 3 products, which gives odd counts for the grid. *Exam Kits* is empty on purpose. One product was added by hand in the Table Editor. `database/queries.sql` holds the 7 exercises (list, filter, search, price filter and sort, join, count with a `LEFT JOIN`, and a targeted update of one image). The app is unchanged.

**Demo script:** Title card → `seed.sql` (batch insert, no duplicates) → all rows in the SQL Editor → counts per category with Exam Kits at 0 → one category → under ₹100, search and join → targeted update and the product added by hand. Full script: [docs/DEMO_SCRIPT.md](DEMO_SCRIPT.md).

## Assignment 8 — Secure Data API

| Item | Value |
| --- | --- |
| Tag | [`assignment-8`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-8) |
| Screenshots | [Public reads (200)](../demo/screenshots/A8-1-get.png) · [Guest write denied (401)](../demo/screenshots/A8-2-denied.png) |
| Demo (30–60 s) | [demo/videos/A8-data-api-security.mp4](../demo/videos/A8-data-api-security.mp4) |
| Test evidence | [docs/evidence/A8-data-api.md](evidence/A8-data-api.md) |

**Change summary:** Made the catalogue publicly readable and not writable. `database/permissions.sql` revokes everything for `anon` and `authenticated`, grants `SELECT` only, keeps RLS on, and adds one `SELECT` policy per table. A Postman collection tests four reads and a guest PATCH. The guest PATCH is refused with `401` and the price stays the same. The write-up explains the difference between table exposure, operation privileges and row policies, and why only the publishable key is used in a client. The app is unchanged.

**Demo script:** Title card → which keys may go in the app → exposure, grants and row policies → `permissions.sql` → four GET requests return 200 → guest PATCH is denied with 401 → price is unchanged. Full script: [docs/DEMO_SCRIPT.md](DEMO_SCRIPT.md).

## Assignment 9 — Live categories

| Item | Value |
| --- | --- |
| Tag | [`assignment-9`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-9) |
| Screenshots | [Live categories](../demo/screenshots/A9-1-live-categories.png) · [Load error](../demo/screenshots/A9-2-load-error.png) · [Empty catalogue](../demo/screenshots/A9-3-empty-catalogue.png) · [Missing settings](../demo/screenshots/A9-4-missing-config.png) |
| Demo (30–60 s) | [demo/videos/A9-live-categories.mp4](../demo/videos/A9-live-categories.mp4) |
| Test evidence | [docs/evidence/A9-live-categories.md](evidence/A9-live-categories.md) |

**Change summary:** Installed `@supabase/supabase-js` and added `utils/supabase.ts`, which reads the project URL and **publishable** key from `.env` (`.env.example` has blank placeholders, and `.env` is ignored). Moved `Category` to `src/types/category.ts` and converted database ids to strings. Home now loads categories with `useState` and `useEffect` once per mount, selects `id, name, image`, and ignores late answers after cleanup. It shows loading, error and empty states, and a readable message when the settings are missing. The reusable `CategoryCard` grid, search preview, clear button, tabs and navigation still work. **Limitation:** the category screen keeps its local products until Assignment 10, and its local ids are aligned with the database ids.

**Demo script:** Home loads live categories → search and clear → open Study Gear and go back → request error → empty catalogue → missing settings. Optional live check: edit a category name in the Table Editor and reload. Full script: [docs/DEMO_SCRIPT.md](DEMO_SCRIPT.md).

## Assignment 10 — Live product catalogue

| Item | Value |
| --- | --- |
| Tag | [`assignment-10`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-10) |
| Screenshots | [Category products](../demo/screenshots/A10-1-category-products.png) · [Odd-count grid](../demo/screenshots/A10-2-odd-count-grid.png) · [Category not found](../demo/screenshots/A10-3-not-found.png) · [Request error](../demo/screenshots/A10-4-request-error.png) · [Empty category](../demo/screenshots/A10-5-empty-category.png) |
| Demo (30–60 s) | [demo/videos/A10-live-products.mp4](../demo/videos/A10-live-products.mp4) |
| Test evidence | [docs/evidence/A10-live-products.md](evidence/A10-live-products.md) |

**Change summary:** Moved `Product` to `src/types/product.ts` and renamed `categoryId` to `category_id`. The category screen reads the route id and asks Supabase for the category (`eq` + `maybeSingle`) and its products (`eq` on `category_id`) together with `Promise.all`. It fetches again when the id changes and ignores answers for old ids. Loading, request error, valid empty category and category not found are four different views. Ids become strings and `price` a number. The reusable `ProductCard` and two-column `FlatList` stay, with a layout-only empty cell so an odd last card keeps its width. The local catalogue files and the bestsellers strip (which used them) are removed. **ADD** is still a placeholder alert. The README now covers the architecture, schema relationship, setup, security model, test scenarios and screenshots.

**Demo script:** Home → open Stationery → server-side filter → odd-count grid → switch chips → Highlighter Set from the Table Editor → Exam Kits empty message → `/category/9999` → request failure. Full script: [docs/DEMO_SCRIPT.md](DEMO_SCRIPT.md).

---

# Week 4 — Shopping cart

Assignments 11 to 15 add an in-memory basket that is shared by every screen. Each one needs the same five items as above, plus test evidence in [`docs/evidence/`](evidence/).

## Assignment 11 — Shared cart foundation

| Item | Value |
| --- | --- |
| Tag | [`assignment-11`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-11) |
| Screenshots | [Added twice, one row](../demo/screenshots/A11-1-add-twice.png) · [Count kept across categories](../demo/screenshots/A11-2-across-categories.png) |
| Demo (30–60 s) | [demo/videos/A11-cart-foundation.mp4](../demo/videos/A11-cart-foundation.mp4) |
| Test evidence | [docs/evidence/A11-cart-foundation.md](evidence/A11-cart-foundation.md) |

**Change summary:** Added a typed `CartItem`, a `CartProvider` and a `useCart` hook. The provider wraps the root `Stack` once, so the basket belongs to the app. `addToCart` uses a functional `setItems` update: a new product adds a row, a known product id raises that row's count, and old state is never changed. ADD now changes the basket. Two products with the same name but different ids stay separate.

**Demo script:** Open a category → tap ADD twice on one product and show `1 row · 2 items` → switch to another category and add one → go back and show the count is still there.

## Assignment 12 — Quantity selector

| Item | Value |
| --- | --- |
| Tag | [`assignment-12`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-12) |
| Screenshots | [Selector on the cards](../demo/screenshots/A12-1-stepper.png) · [320 px wide layout](../demo/screenshots/A12-2-narrow-layout.png) |
| Demo (30–60 s) | [demo/videos/A12-quantity-selector.mp4](../demo/videos/A12-quantity-selector.mp4) |
| Test evidence | [docs/evidence/A12-quantity-selector.md](evidence/A12-quantity-selector.md) |

**Change summary:** ProductCard now shows ADD when the shared count is 0, and minus, count and plus otherwise. `decrementQuantity` removes one unit and filters the row out at zero. An unknown id is a no-op. The card has no count state of its own. All updates are functional, so five fast taps after ADD give 6. Buttons have accessible labels and the footer wraps on narrow cards.

**Demo script:** Tap ADD → plus twice → minus → add a second product → minus it to zero and show ADD return → switch category and come back → the counts still match.

## Assignment 13 — Floating cart summary

| Item | Value |
| --- | --- |
| Tag | [`assignment-13`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-13) |
| Screenshots | [Bar on a category screen](../demo/screenshots/A13-1-floating-bar.png) · [Bar above the tab bar on Home](../demo/screenshots/A13-2-home-bar.png) |
| Demo (30–60 s) | [demo/videos/A13-floating-cart-bar.mp4](../demo/videos/A13-floating-cart-bar.mp4) |
| Test evidence | [docs/evidence/A13-floating-cart-bar.md](evidence/A13-floating-cart-bar.md) |

**Change summary:** Totals are derived: `totalItems` sums the counts and `totalAmount` sums price × count with `reduce`, inside the provider with `useMemo`. Nothing is stored twice. `FloatingCartBar` shows the units and the amount with two decimals and opens `/cart`. It is hidden when the basket is empty, mounted on Home and on category screens, and the lists reserve space so the last product stays reachable. `/cart` is a placeholder until the next step.

**Demo script:** Show no bar when empty → add 2 notebooks and a pen → show 3 items and the total → minus once → open Home and show the same bar → View Cart → Back → scroll to the last product → remove everything and watch the bar disappear.

## Assignment 14 — Interactive cart screen

| Item | Value |
| --- | --- |
| Tag | [`assignment-14`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-14) |
| Screenshots | [Cart with two rows](../demo/screenshots/A14-1-cart-screen.png) · [Empty cart](../demo/screenshots/A14-2-empty-cart.png) |
| Demo (30–60 s) | [demo/videos/A14-cart-screen.mp4](../demo/videos/A14-cart-screen.mp4) |
| Test evidence | [docs/evidence/A14-cart-screen.md](evidence/A14-cart-screen.md) |

**Change summary:** `/cart` is now a `FlatList` of unique rows keyed by product id. `CartRow` shows the image, name, pack size, unit price, count and line total, and uses the existing add and decrement actions. The provider gained `removeFromCart` and `clearCart`. The footer shows the total, items and products from the same basket. Clear Cart asks first, and an empty basket shows a friendly view with Start Shopping and no stale total or checkout button. Cards, the bar and the cart stay in sync after Back.

**Demo script:** Add 2 notebooks and 3 pens → open the cart → show rows and footer → plus and minus → remove the notebook row → Clear Cart then Cancel → Clear Cart then confirm → empty view → Start Shopping → ADD is back on the cards.

## Assignment 15 — Complete shopping flow

| Item | Value |
| --- | --- |
| Tag | [`assignment-15`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-15) |
| Screenshots | [Cart with three products from three categories](../demo/screenshots/A15-1-cart-three-products.png) · [Empty category and failed request](../demo/screenshots/A15-2-empty-vs-error.png) |
| Demo (30–60 s, longer allowed for the last milestone) | [demo/videos/A15-complete-shopping-flow.mp4](../demo/videos/A15-complete-shopping-flow.mp4) |
| Test evidence | [docs/evidence/A15-complete-shopping-flow.md](evidence/A15-complete-shopping-flow.md) |

**Change summary:** Ran a full browse, add, adjust, cart, remove and return flow with three products from three categories, and kept one provider above the routes. A 30-check regression matrix against the live database found two real problems and both are fixed: a basket row kept a stale price after the catalogue price changed (the card and the bar disagreed), and the cart's Remove control was too small to tap. The empty, failed-request, offline and unknown-id states from A10 still show different messages with no mock products. `docs/CART.md` documents the state shape, actions, derived totals, why the basket resets on restart, and pack size versus count.

**Demo script:** Add products from three categories → open the cart and show all four surfaces agree → adjust and remove → go back → reload to show the reset → show Restocking soon, the failed-request view and Category not found.

# Week 5 — Accounts

## Assignment 16 — Sign-up and sign-in form

| Item | Value |
| --- | --- |
| Tag | [`assignment-16`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-16) |
| Screenshots | [Valid sign-up form, passwords masked](../demo/screenshots/A16-1-signup-form.png) · [Three validation errors at once](../demo/screenshots/A16-2-validation-errors.png) |
| Demo (30–60 s) | [demo/videos/A16-signup-form.mp4](../demo/videos/A16-signup-form.mp4) |
| Test evidence | [docs/evidence/A16-signup-form.md](evidence/A16-signup-form.md) |

**Change summary:** Built a sign-up and sign-in form with controlled inputs, a mode switch, masked passwords and field-by-field errors. Name and email are trimmed and the password is never changed. Sign up needs a name, a valid email, 8 or more characters and a matching confirmation. A valid submit shows only a local message and sends nothing. Added an account button to Home and a Back action. Checked with 11 rule tests and 23 live browser checks, including that no request reaches the auth service.

**Demo script:** Home → tap the account button → show Sign up and Sign in → submit blank → type a bad email, short password and a mismatch → switch to Sign in → show the local message → Back.

## Assignment 17 — Supabase Auth connected

| Item | Value |
| --- | --- |
| Tag | [`assignment-17`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-17) |
| Screenshots | [Wrong password error, no navigation](../demo/screenshots/A17-1-wrong-password.png) · [Signed in, profile placeholder](../demo/screenshots/A17-2-signed-in.png) |
| Demo (30–60 s) | [demo/videos/A17-supabase-auth.mp4](../demo/videos/A17-supabase-auth.mp4) |
| Test evidence | [docs/evidence/A17-supabase-auth.md](evidence/A17-supabase-auth.md) |

**Change summary:** Connected the form to Supabase Auth with signUp (the full name goes in as user metadata) and signInWithPassword, using the same client and public settings as before. Only a response with a real session counts as signed in. While a request runs, the button and inputs are locked and the screen shows progress text. Five rapid submits sent exactly one request. A wrong password and an offline request show clear messages and stay on the form. A sign-up that returns a user with no session shows a confirmation message and never opens the profile. The password goes to the Auth service only and is not stored, logged or shown. 26 live browser checks and 9 new rule tests pass.

**Demo script:** Home → account button → wrong password error → offline error → real account with the email hidden → progress text while waiting → profile opens → no password or token shown.

## Assignment 18 — Protected profile

| Item | Value |
| --- | --- |
| Tag | [`assignment-18`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-18) |
| Screenshots | [Profile of the signed-in account](../demo/screenshots/A18-1-profile.png) · [Offline with Retry](../demo/screenshots/A18-2-offline-retry.png) |
| Demo (30–60 s) | [demo/videos/A18-protected-profile.mp4](../demo/videos/A18-protected-profile.mp4) |
| Test evidence | [docs/evidence/A18-protected-profile.md](evidence/A18-protected-profile.md) |

**Change summary:** Built a profile screen that shows the real signed-in shopper. It reads the session, then asks the server for the user, and only then draws the name, email, initials and join date. A guest is sent to the sign-in form with no private screen ever drawn. A missing name or date gets a safe fallback. An invalid session, no connection and missing settings each have their own message, with Retry or Sign in where it helps, and no old details stay on screen. The effect cleans up when the shopper leaves. The Home account icon opens the profile. 28 live browser checks and 10 new rule tests pass.

**Demo script:** Guest taps the account icon and lands on the form → sign in → the profile shows the real name, email, initials and date → offline shows Retry and Retry works → an invalid session shows no private details.

## Assignment 19 — Session persistence and logout

| Item | Value |
| --- | --- |
| Tag | [`assignment-19`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-19) |
| Screenshots | [Profile with the Sign out button](../demo/screenshots/A19-1-profile-sign-out.png) · [A real sign-out failure: still signed in](../demo/screenshots/A19-2-signout-failed.png) |
| Demo (30–60 s) | [demo/videos/A19-session-and-logout.mp4](../demo/videos/A19-session-and-logout.mp4) |
| Test evidence | [docs/evidence/A19-session-and-logout.md](evidence/A19-session-and-logout.md) |

**Change summary:** The session now survives a reopen, kept only by the Supabase SDK (AsyncStorage on a phone, browser storage on the web), with token refresh tied to the app state and the listener removed on cleanup. Sign out uses the local scope, locks the button while it runs, clears the basket and sends the shopper to the form. Back and deep links cannot bring the old profile back. A second account shows only itself. I found that the SDK removes the local session before telling the server, so a failed request does not mean the shopper is still signed in. The app now checks what is really stored and says the right thing. I also fixed an A18 bug that removed a good session after a temporary server error. docs/AUTH.md explains that session storage and basket storage are different and that this setup is not production security. 30 live browser checks and 11 new tests pass. Phone storage and a real background cycle were not tested.

**Demo script:** Sign in → reload to show the session survives → add an item to the basket → sign out and see the form with no profile → the basket is gone and guest browsing works → a second account sees only itself → sign out with no connection and read the honest notice.

## Assignment 20 — Integrated CampusStore milestone

| Item | Value |
| --- | --- |
| Tag | [`assignment-20`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-20) |
| Screenshots | [Basket while signed in](../demo/screenshots/A20-1-cart-signed-in.png) · [Guest after sign out](../demo/screenshots/A20-2-guest-after-logout.png) · [Home on an Android emulator](../demo/screenshots/A20-3-android-home.png) · [Account form on an Android emulator](../demo/screenshots/A20-4-android-account.png) |
| Demo (60–90 s) | [demo/videos/A20-integrated-campusstore.mp4](../demo/videos/A20-integrated-campusstore.mp4) |
| Test evidence | [docs/evidence/A20-integrated-milestone.md](evidence/A20-integrated-milestone.md) |

**Change summary:** This milestone joins everything: a guest browses the live catalogue, edits a basket, signs up or in, opens the profile, returns to the catalogue with the basket intact and signs out, which clears the basket. I checked that guest and signed-in roles can both read the catalogue and both are refused when they try to update a product. The test matrix has observed results for missing settings, offline catalogue and sign-in, an unknown category, wrong credentials, a sign-up with no session, a session restart and two users on one device (22 of 22 browser checks). The account screens pass a spacing, name and tap-size audit at 320 and 390 px. While testing I found that an offline category waited about 12 seconds because the SDK retried quietly. Catalogue reads now fail fast, and the error shows in about 2.4 seconds. The app opens on an Android emulator and shows the live catalogue and the account form. Typing a sign-in on that emulator was not possible, so a kept session after closing the app is not proven on a phone. The README now has setup steps, diagrams, a test matrix and limits.

**Demo script:** Guest Home → add items from two categories → edit the cart → wrong password, then the right one → profile → back to Home with the basket intact → sign out and see the basket cleared → offline category error → unknown category page.
