# Changelog

All notable changes to CampusStore are recorded in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Each course milestone is a tagged release.

## [assignment-20] — Integrated CampusStore milestone

### Added
- `docs/evidence/A20-integrated-milestone.md`: the observed test matrix, catalogue permission results for both roles, a UI review, the emulator launch and a secrets check.
- README: setup steps for a fresh Supabase project, a state and data-flow diagram, an auth-flow diagram, a test matrix and a final demo link.
- `docs/TESTING.md` section 10 and timed demo scripts for A11 to A20.
- 4 more screenshots (two from an Android emulator) and a 70-second final demo.

### Changed
- The three catalogue reads now use `.retry(false)`. With the network cut, the error used to take about 12 seconds (the SDK retried quietly three times). It now shows in about 2.4 seconds.

### Checked
- Guest and signed-in roles can read the catalogue. Both are refused when they try to update a product (401 and 403).
- 22 integrated browser checks, 8 UI audit checks, and the A9, A10, A14, A15 and A19 suites all pass. `tsc`, lint, 67 logic tests and the Android bundle pass.

## [assignment-19] — Session persistence and logout

### Added
- The Supabase client now keeps the session (AsyncStorage on a phone, the SDK's own storage on the web) and refreshes tokens.
- `src/auth/autoRefresh.ts`: starts and stops token refresh with the app state. The root layout adds the listener and removes it on cleanup.
- A Sign out button on the profile (local scope). It locks while it runs and clears the basket on success.
- The profile checks the session again whenever it comes back into focus.
- `docs/AUTH.md`: how sessions work, why session storage and basket storage are different, and why this setup is not production security.
- 11 more tests (`npm test` now runs 67).

### Fixed
- The profile no longer removes a good session after a temporary server error. Only a session the server rejects is removed.
- Sign-out messages tell the truth. If the device is signed out but the server was not reached, the form says so. "Still signed in" appears only when the session is really still stored.

## [assignment-18] — Protected profile

### Added
- `src/app/profile.tsx`: a profile that asks Supabase for the session, then asks the server who the user is (`getSession`, then `getUser`). It shows the full name, email, initials and join date, with safe fallbacks.
- Separate views for loading, a guest (sent to the form), an ended session, no connection (Retry), an unknown error and missing settings. No old details are shown after a failure.
- `src/auth/profileRules.ts` and 10 more tests (`npm test` now runs 56).
- A Back to Home button on the profile.

### Changed
- The Home account icon now opens `/profile`. A guest is sent on to the sign-in form.

## [assignment-17] — Supabase Auth connected

### Added
- `src/auth/authService.ts`: `signUp` (with the full name as user metadata) and `signInWithPassword` through the existing Supabase client.
- `src/auth/authMessages.ts`: reads each answer. Only a response with a real session counts as signed in. A user without a session shows a confirmation message. Short, safe messages for wrong password, offline, existing account, weak password and rate limits.
- A pending state with progress text, a locked button and locked inputs, and a guard that ignores extra submits.
- `src/app/profile.tsx`: a temporary placeholder that opens only with a real session.
- 9 more tests (`npm test` now runs 46).

### Changed
- A successful sign-in clears the passwords and replaces the form with `/profile`.

## [assignment-16] — Sign-up and sign-in form

### Added
- `src/app/signup.tsx`: one screen with a Sign up / Sign in switch. Controlled inputs, masked passwords, per-field errors read out by screen readers, a keyboard-aware scroll view and a Back button.
- `src/auth/validation.ts`: the form rules as pure functions. Name and email are trimmed. The password is never changed. Sign up needs 8 or more characters and a matching confirmation.
- An account button in the Home header that opens the form.
- 11 more tests (`npm test` now runs 37).

### Notes
- A valid form only shows a local message. Nothing is sent to Supabase yet.

## [assignment-15] — Complete shopping flow

### Added
- `refreshItems` rule and `syncProducts` action. Basket rows now follow the catalogue after every category load. Counts never change.
- `docs/CART.md` with the state shape, action contracts, derived totals, why the basket resets, and pack size versus selected count.
- A 30-check regression matrix (`docs/evidence/A15-complete-shopping-flow.md`) and 5 more basket tests (26 in total).
- A Cart section in the README, with a state diagram, and Week 4 results in `docs/TESTING.md`.

### Fixed
- **Stale price in the basket.** After a catalogue price change the card showed the new price while the bar and cart kept the old one. `addItem` and `syncProducts` now keep the row in step.
- **Tiny Remove target.** The cart's Remove control is now a real button with a larger tap area, and the stepper buttons have a larger `hitSlop`.

## [assignment-14] — Interactive cart screen

### Added
- Full `/cart` screen: a `FlatList` of unique rows keyed by product id, with image, name, pack size, unit price, count and line total.
- `CartRow` component that only draws a row and calls back.
- `removeFromCart(productId)` and `clearCart()` in the provider, backed by the pure `removeItem` rule.
- A footer with the total, the item count and the product count, all taken from the shared basket.
- A clear confirmation (Cancel or Clear Cart) and an empty view with **Start Shopping**.
- 5 more basket tests (21 in total) and `docs/evidence/A14-cart-screen.md` with 19 passing browser checks.

### Changed
- The `/cart` placeholder is replaced by the real screen.

## [assignment-13] — Floating cart summary

### Added
- `totalItems` and `totalAmount`, worked out with `reduce` from the basket on every render. They are never stored in state.
- `FloatingCartBar` with the unit count, the total to two decimals and **View Cart**. It is hidden when the basket is empty.
- The bar is mounted on Home (above the tab bar) and on the category screen, with bottom space reserved so the last item stays reachable.
- `/cart` route with a small placeholder.
- 5 more basket tests (16 in total) and `docs/evidence/A13-floating-cart-bar.md` with 15 passing browser checks.

### Removed
- The temporary `Cart (test)` readout.

## [assignment-12] — Quantity selector

### Added
- `decrementItem` basket rule and `decrementQuantity(productId)` context action. A row at count 1 is removed, and an unknown id changes nothing.
- Quantity selector in `ProductCard`: ADD at zero, otherwise minus, count and plus.
- Accessible labels for the buttons and the count.
- 6 more basket tests (11 in total) and `docs/evidence/A12-quantity-selector.md` with 11 passing browser checks.

### Changed
- The card footer wraps on very narrow screens so the selector never overflows.

## [assignment-11] — Shared cart foundation

### Added
- `CartItem` type (`product` and `count`), kept separate from the pack size label `product.quantity`.
- `src/context/cartLogic.ts` with pure `addItem` and `countFor` functions that never change the old list.
- `CartProvider` and `useCart` in `src/context/CartContext.tsx`, mounted once above the root `Stack`.
- `addToCart` and `getProductCount`, using functional `setItems` updates and the product id as identity.
- A temporary `Cart (test)` readout on the category screen.
- `npm run test:cart` with 5 basket tests, and `docs/evidence/A11-cart-foundation.md` with 11 passing browser checks.

### Changed
- `ProductCard` adds to the shared basket. The "coming soon" alert is gone.

## [assignment-10] — Live product catalogue

### Added
- `src/types/product.ts` with `id`, `name`, `image`, `category_id`, `quantity` and a numeric `price`.
- The category screen loads its category (`eq` + `maybeSingle`) and products (`eq` on `category_id`) from Supabase with `Promise.all`, and fetches again when the route id changes.
- Four different views: loading, request error, valid empty category and category not found. Ids that are not numbers show *Category not found* without a request.
- A layout-only empty grid cell so an odd last card keeps its width. The header count uses real products only.
- `docs/evidence/A10-live-products.md` with 29 passing checks, plus README sections for the architecture, setup, security model and test scenarios.

### Changed
- `categoryId` is now `category_id` everywhere.
- Category chips are loaded from Supabase.

### Removed
- `src/data/categories.ts` and `src/data/products.ts`, and every import of them.
- The "Campus bestsellers" strip on Home, because it used the local product list.

## [assignment-9] — Live categories

### Added
- `@supabase/supabase-js` and `utils/supabase.ts`, which reads `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (publishable key only).
- `.env.example` with blank placeholders. A missing or invalid setting shows a readable message instead of a crash.
- `src/types/category.ts`. Database ids are converted to strings.
- Home loads categories from Supabase once per mount, with loading, error and empty states, and a guard against late answers.
- `docs/evidence/A9-live-categories.md` with 16 passing checks and screenshots of each state.

### Changed
- Promo banners find their category by name instead of a fixed id.
- Local categories and products use the real database ids, as a temporary step.

### Known limitation
- The category screen still uses local products until Assignment 10.

## [assignment-8] — Secure Data API

### Added
- `database/permissions.sql`: `SELECT`-only grants for `anon` and `authenticated`, one `SELECT` policy per table, and queries that verify the grants, policies and RLS.
- A Postman collection (`docs/postman/`) with four read requests, a guest write test and an unchanged-data check.
- `docs/evidence/A8-data-api.md`: redacted request and response evidence, and a plain explanation of exposure, grants and policies.
- A Security model section in the README.

### Unchanged
- The app still uses its local arrays.

## [assignment-7] — Seed data and SQL exercises

### Added
- `database/seed.sql`: 6 categories and 15 products with numeric prices, pack-size labels and HTTPS photos. Products find their category by name. Running it twice adds nothing.
- `database/queries.sql`: 7 exercises for listing, filtering, searching, sorting, joining, counting per category (with a `LEFT JOIN`) and a targeted image update.
- `docs/evidence/A7-seed-and-queries.md`, with results read back from the live project.
- One product added by hand in the Table Editor, to show a manual insert next to the batch insert.

### Unchanged
- The app still uses its local arrays.

## [assignment-6] — Database schema

### Added
- A Supabase (PostgreSQL) development project for the catalogue.
- `database/schema.sql`: the `category` and `products` tables with generated ids, a unique category name, a nonnegative numeric price, and a required foreign key with `ON DELETE RESTRICT`.
- Row Level Security enabled on both tables, with no policies and no client access yet.
- `database/schema-checks.sql`: controlled tests for negative prices, invalid category references, null values, duplicate names and blocked deletes.
- `docs/evidence/A6-schema.md` and a Backend section in the README that explains the one-to-many relationship.
- `.env` files are now ignored by git.

### Unchanged
- The app still uses its local arrays.

## [assignment-5] — Complete browsing experience

### Added
- A two-column product catalog using `FlatList` with `data`, `renderItem`, `keyExtractor`, `numColumns={2}` and `columnWrapperStyle`.
- A `ListHeaderComponent` with category chips for switching in place, the category title and an item-count badge.
- A `ListEmptyComponent` ("Restocking soon") for valid categories with no products. *Exam Kits* has none on purpose.
- A separate *404 · Category not found* view for unknown ids.
- A redesigned Home:
  - a pickup-location card with the pickup time (ETA)
  - a sticky search bar with an inline clear (✕) button
  - a swipeable row of promo banners (`src/data/promotions.ts`)
  - a 3-column tinted category grid
  - a "Campus bestsellers" strip
  - a highlights card
- A redesigned Explore tab: a live status pill, pickup points with walking times, and a "how it works" section.
- Reusable `SectionHeader` and `SearchIcon` components.
- Brand assets: an app icon, adaptive Android icon layers, a monochrome icon, a splash screen and a favicon.
- Documentation: a product README, `docs/TESTING.md`, `docs/SUBMISSION.md` and this changelog.

### Changed
- The design system (`src/constants/theme.ts`) now has brand, surface, text and feedback colour tokens, a 4-pt spacing scale, a radius scale and elevation styles.
- `ProductCard` and `CategoryCard` were restyled to match current shopping-app conventions.
- Stack headers are now white with minimal back buttons.
- The category screen respects bottom safe-area edges.
- The MIT license now names the project owner.

### Removed
- The ScrollView + `map` product listing, replaced by `FlatList`.
- The Expo starter icon set.

## [assignment-4] — Product data and reusable cards

### Added
- A `Product` type and 15 campus products, linked to categories through `categoryId`.
- A reusable `ProductCard` with a typed `onAdd: (product: Product) => void` callback. It shows the image, name (at most 2 lines), pack size, `₹` price and **ADD**.
- Category filtering with `products.filter(p => p.categoryId === id)`.
- An **ADD** alert that names the product. There is no cart state.

## [assignment-3] — Category navigation

### Added
- A root `Stack` layout, with Home and Explore moved into the `(tabs)` route group.
- A single dynamic route, `src/app/category/[id].tsx`.
- Navigation with `router.push`, a typed `useLocalSearchParams`, and a `categories.find` lookup.
- The header title `category?.name ?? 'Category'` and a *Category not found* state.

### Changed
- Tapping a category now navigates to its screen. Before, it showed an alert.

## [assignment-2] — Interactive Home and data-driven categories

### Added
- A controlled search input (`useState`) with a conditional **Clear** button and a "Searching for: …" preview of the trimmed query.
- A `Category` type and campus categories in `src/data/categories.ts`.
- A reusable `CategoryCard` with an `onPress` callback and an image fallback.
- A data-driven grid built with `categories.map` and `flexWrap`.

## [assignment-1] — Static Home shell

### Added
- A CampusStore Home screen with a header (app name, tagline, campus location in a horizontal row), a search `TextInput` and a scrollable *Shop by Category* introduction.
- StyleSheet-based styling with shared design tokens, and a safe-area aware layout.

### Removed
- Expo starter screens, components, hooks and demo assets.
