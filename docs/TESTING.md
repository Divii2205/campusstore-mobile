# QA Test Plan

This document lists the checks that run before every tagged milestone and the most recent results.

> **Note:** TC-01 to TC-16 were first written for the local-data build (A1–A5). Since Assignment 10 the same screens read from Supabase. The live results are in section 4.

## 1. Static checks

| Check | Command | Expected |
| --- | --- | --- |
| Type check | `npx tsc --noEmit` | No errors (strict mode) |
| Lint | `npm run lint` | No errors or warnings |
| Native bundle | `npx expo export --platform android` | The bundle builds successfully |

## 2. Functional test cases

| ID | Area | Steps | Expected result |
| --- | --- | --- | --- |
| TC-01 | Launch | Open the app | Home renders the app name, tagline, campus location, search, promos and category grid |
| TC-02 | Search | Focus search with no text | No clear (✕) button is shown |
| TC-03 | Search | Type `  gel pens ` | The preview reads *Searching for: "gel pens"* (trimmed) and ✕ appears |
| TC-04 | Search | Tap ✕ | The input empties, and the preview and ✕ disappear |
| TC-05 | Search | Type only spaces | ✕ is shown and no preview appears |
| TC-06 | Navigation | Tap each of the 6 category tiles | `/category/<id>` opens with the matching title |
| TC-07 | Navigation | Open a category, then press back | You return to Home |
| TC-08 | Filtering | Open *Study Gear* | Only its own products are listed (4 in the live data) |
| TC-09 | Catalog | Open any stocked category | Two cards per row. An odd last card keeps half width |
| TC-10 | Catalog | Tap a category chip | The list switches to that category in place |
| TC-11 | ADD | Tap **ADD** on a product | An alert names that product and says the cart is coming soon. No counter appears |
| TC-12 | Empty state | Open *Exam Kits* | "Restocking soon" appears, with 0 items in the header |
| TC-13 | Invalid id | Open `/category/999` | A *404 · Category not found* view appears, different from TC-12 |
| TC-14 | Tabs | Switch between Home and Explore | Both render. Category screens open above the tabs |
| TC-15 | Resilience | Go offline and reopen a category | Images fall back to the item's initial and the layout stays intact |
| TC-16 | Layout | Run on a small phone (360 × 640) | Text stays readable, every screen scrolls, and nothing is clipped |

## 3. Latest results

Run against the `assignment-5` build in a phone-size browser (390 × 844 at 2×), using a scripted Chromium session:

| Result | Cases |
| --- | --- |
| ✅ Pass | TC-01 to TC-10, TC-12 and TC-13. That is 17 automated assertions, including all 6 category routes and the back navigation |
| 🔲 Manual on device | TC-11 (`Alert` is a no-op on web), TC-14 to TC-16 |
| Console errors | None |

Run the manual cases on a physical device in Expo Go before recording each demo.

## 4. Week 3 live-data checks (A9 and A10)

These run against the real Supabase project in a phone-size browser (390 × 844). The scripts read the database themselves and compare it with what is on screen. The error, empty and slow cases use a controlled response, so the database is not changed.

| Area | Checks | Result | Evidence |
| --- | --- | --- | --- |
| Home categories (A9) | Live rows, search preview, navigation with database ids, promo banners, loading, empty, error, network failure, missing settings | ✅ 16 / 16 | [A9 evidence](evidence/A9-live-categories.md) |
| Category products (A10) | Each category shows only its own products, counts, empty category, server-side filter, equal widths for odd and even counts, not found, request error, loading, chip switching, late answers | ✅ 29 / 29 | [A10 evidence](evidence/A10-live-products.md) |
| Database rules (A6–A8) | Constraints, seed counts, queries, read-only grants, denied guest write | ✅ Passing | [A6](evidence/A6-schema.md) · [A7](evidence/A7-seed-and-queries.md) · [A8](evidence/A8-data-api.md) |

Static checks for the final build:

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | ✅ No errors |
| `npm run lint` | ✅ No errors or warnings |

Still manual on a device: the **ADD** alert (`Alert` does nothing on the web preview).

## 5. Week 4 cart checks (A11 to A15)

| Area | How | Result | Evidence |
| --- | --- | --- | --- |
| Basket rules (add, decrement, remove, totals, refresh) | `npm run test:cart` (Node's test runner, no device) | ✅ 26 / 26 | [A11](evidence/A11-cart-foundation.md) · [A12](evidence/A12-quantity-selector.md) |
| Shared cart (A11) | Browser, real Supabase | ✅ 11 / 11 | [A11](evidence/A11-cart-foundation.md) |
| Quantity selector (A12) | Browser, real Supabase, 320 px screen | ✅ 11 / 11 | [A12](evidence/A12-quantity-selector.md) |
| Floating bar (A13) | Browser, real Supabase | ✅ 15 / 15 | [A13](evidence/A13-floating-cart-bar.md) |
| Cart screen (A14) | Browser, real Supabase | ✅ 19 / 19 | [A14](evidence/A14-cart-screen.md) |
| Regression matrix (A15) | Browser, real Supabase | ✅ 30 / 30 (27 / 30 before the fixes) | [A15](evidence/A15-complete-shopping-flow.md) |

Cart actions send no requests to the database. The A15 matrix checks that no write request is made.

Manual on a phone or emulator: native tab bar spacing and safe-area insets. Only the web preview was measured.

## 6. Week 5 account checks (A16)

| Area | How | Result | Evidence |
| --- | --- | --- | --- |
| Form rules (name, email, password length, match, trimming) | `npm test` (11 tests, 37 in all) | ✅ 11 / 11 | [A16](evidence/A16-signup-form.md) |
| Sign-up and sign-in form | Browser test, phone-size and 320 × 480 windows | ✅ 23 / 23 | [A16](evidence/A16-signup-form.md) |

The A16 test also checks that no request is sent to the auth service. Real sign-up and sign-in are tested from Assignment 17.

## 7. Week 5 live Auth checks (A17)

These run against the real Supabase project with made-up test accounts. Passwords stay in the local `.env`.

| Area | How | Result | Evidence |
| --- | --- | --- | --- |
| Reading Auth answers (session vs user, error messages) | `npm test` (9 tests, 46 in all) | ✅ 9 / 9 | [A17](evidence/A17-supabase-auth.md) |
| Real sign-up and sign-in, wrong password, offline, duplicate taps, no-session answer, guest at /profile, no leaked password or token | Browser test, phone-size window | ✅ 26 / 26 | [A17](evidence/A17-supabase-auth.md) |

> The A16 browser test expects the old local message after a valid submit. Since A17 that submit calls Supabase, so those checks no longer apply. The A16 rule tests still pass.

## 8. Week 5 profile checks (A18)

| Area | How | Result | Evidence |
| --- | --- | --- | --- |
| Name, initials, date and error-type rules | `npm test` (10 tests, 56 in all) | ✅ 10 / 10 | [A18](evidence/A18-protected-profile.md) |
| Guest redirect with no private flash, real identities, safe fallbacks, invalid session, offline Retry, leaving during a slow check, missing settings, no leaked secrets | Browser test, phone-size window, real project | ✅ 28 / 28 | [A18](evidence/A18-protected-profile.md) |

> The A17 browser test looked for the old placeholder text "You are signed in". The profile replaced it, so that one check no longer applies. Every A17 sign-in check still passes against the new screen.

## 9. Week 5 session checks (A19)

| Area | How | Result | Evidence |
| --- | --- | --- | --- |
| Token refresh with the app state, sign-out results | `npm test` (11 tests, 67 in all), with fake objects | ✅ 11 / 11 | [A19](evidence/A19-session-and-logout.md) |
| Session survives a fresh load, sign out, basket cleared, Back and deep links, account switch, honest failures, storage contents, no leaks | Browser test, real project | ✅ 30 / 30 | [A19](evidence/A19-session-and-logout.md) |

Not tested: AsyncStorage on a phone and a real background and foreground cycle. See [docs/AUTH.md](AUTH.md).

## 10. Final integrated checks (A20)

Run against the real Supabase project and the final build.

| Area | How | Result | Evidence |
| --- | --- | --- | --- |
| Guest → basket → sign up → profile → catalogue → logout, plus missing settings, offline catalogue and sign-in, invalid category, wrong password, no-session sign-up, session restart, two-user isolation | Browser test, phone-size window | ✅ 22 / 22 | [A20](evidence/A20-integrated-milestone.md) |
| Guest and signed-in roles can read the catalogue. Neither can write | Direct API calls (guest key and a signed-in token) | ✅ Reads 200. Updates refused with 401 and 403. Price unchanged | [A20](evidence/A20-integrated-milestone.md) |
| Spacing, names and tap sizes of the account screens | Browser audit at 320 px and 390 px | ✅ 8 / 8 | [A20](evidence/A20-integrated-milestone.md) |
| Earlier milestones still work | A9 (16), A10 (29), A14 (19), A15 (30), A19 (30) browser tests | ✅ All pass | [A20](evidence/A20-integrated-milestone.md) |
| Types, lint, logic tests, Android bundle | `tsc`, `npm run lint`, `npm test`, `expo export` | ✅ Pass · 67 / 67 | [A20](evidence/A20-integrated-milestone.md) |
| Launch on a phone or emulator | Expo Go on an Android 16 emulator | ✅ Opens, shows the live catalogue and the account form | [A20](evidence/A20-integrated-milestone.md) |

A reproducible slow error was found and fixed here: offline category reads waited about 12 seconds because the SDK retried silently. They now fail in about 2 seconds.

Not tested on a phone: typing a sign-in, a kept session after closing the app, and a real background cycle. See [docs/AUTH.md](AUTH.md).
