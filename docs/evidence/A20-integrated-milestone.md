# Assignment 20 — Integrated CampusStore milestone evidence

This is the final check of the whole app. It joins the catalogue, the basket and the account flow. Every result below was observed in a real run. Nothing here is invented.

Project address and keys are hidden as `<project-ref>` and `<publishable-key>`.

## What was checked

| Area | How | Result |
| --- | --- | --- |
| Full guest-to-logout flow | Browser test against the real project (`a20`) | ✅ 22 / 22 |
| Catalogue permissions for both roles | Direct API calls with the guest key and a signed-in token | ✅ See below |
| UI review at 320 px and 390 px | Browser audit (`a20-audit`) | ✅ 8 / 8 |
| Earlier milestones still work | A9, A10, A14, A15, A19 test runs on the final build | ✅ All pass |
| Types, lint, logic tests, Android bundle | `tsc`, `npm run lint`, `npm test`, `expo export` | ✅ All pass |
| Launch on an Android emulator | Expo Go on an Android 16 emulator | ✅ Launches. See the limits below. |

## 1. The full flow

Steps in the test, in order:

| Step | Observed |
| --- | --- |
| Guest opens Home | All six live categories show |
| Add 2 notebooks (Stationery) and 1 snack | Bar shows 3 items and ₹210. This equals 2 × the database price + 1 snack price |
| Cart screen, remove one notebook | Total is ₹125, the same as the database prices add up to |
| Back to Home | The bar still shows 2 items and ₹125 |
| Sign up a new account through the form | A real session opens the profile with the new name |
| Back to Home | The basket is unchanged and the total is still ₹125 |
| Cart screen while signed in | It agrees with the bar |
| Fresh page load of `/profile` | Same account. The basket is empty, because it lives in memory |
| Sign out | The basket is cleared. No name or email is left on screen |
| Guest again | The catalogue still works |

## 2. Catalogue permissions (observed)

The guest key is the `anon` role. The signed-in token is the `authenticated` role.

| Request | Guest (`anon`) | Signed in (`authenticated`) |
| --- | --- | --- |
| Read `category` | 200 · 6 rows | 200 · 6 rows |
| Read `products` | 200 · 16 rows | 200 · 16 rows |
| Update a product (the price set to its own value, 85) | **401** `permission denied for table products` | **403** `permission denied for table products` |
| Price of product 10 afterwards | 85 (unchanged) | 85 (unchanged) |

- Only a harmless update was tried. No row was added or deleted on the live table.
- The denied answer carries code `42501`. That is the database saying "no permission".
- `database/permissions.sql` gives both roles `SELECT` only, plus one read policy per table.

## 3. Test matrix

| Case | What was done | Observed result |
| --- | --- | --- |
| Missing configuration | Second app copy with blank `EXPO_PUBLIC_SUPABASE_*` values | Home, sign-up and profile each show a readable setup message. No crash |
| Offline catalogue | All Supabase requests cut | "Couldn’t load this category" with a way back. No crash |
| Offline sign-in | Same cut | "Could not reach the server". The shopper stays on the form |
| Invalid category | Open `/category/9999` | "Category not found" |
| Invalid credentials | Correct email, wrong password | "The email or password is not correct." No navigation |
| Sign-up with no session | The server answers with a user but no session | "Not signed in yet" message. The profile never opens |
| Session restart | New page load at `/profile` | Same account is still signed in |
| Two-user isolation | User D adds an item and signs out. User F signs in | F sees only F's profile and an empty basket. D's name and email are gone |
| Leaks | Console and requests during the run | No password or token in any console message. No write request reached the catalogue tables |
| Page errors | Whole run | None |

## 4. UI review

| Check | Result |
| --- | --- |
| Sign-up form, sign-in form, form with all errors, profile at **320 px** and **390 px** | No sideways overflow |
| Every button, tab and input has an accessible name | Yes |
| Every tap target is at least 24 px | Yes |
| Loading and error views | Home, category and profile have both |
| Empty view | Home and category have one (the profile has no list to be empty) |

## 5. A robustness fix found during this check

**Problem (reproduced):** with the network cut, the category screen showed a loading spinner for about **12 seconds** before the error appeared. The Supabase client retries a dropped read three times, with waits of 1, 2 and 4 seconds, and it did this silently. One test failed because of this.

**Fix:** the three catalogue reads now use `.retry(false)`. The shopper sees the error quickly and can press back or try again.

| | Before | After |
| --- | --- | --- |
| Time until the error shows | 12.0 s | 2.4 s |
| Requests sent | 12 | 3 |

The integrated test went from 21 / 22 to 22 / 22 after the fix.

## 6. Checks on the final build

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | ✅ Passes |
| `npm run lint` | ✅ Passes |
| `npm test` | ✅ 67 / 67 |
| `npx expo export --platform android` | ✅ Builds (1,377 modules) |
| A9 live categories | ✅ 16 / 16 |
| A10 live products | ✅ 29 / 29 |
| A14 cart screen | ✅ 19 / 19 |
| A15 shopping flow | ✅ 30 / 30 |
| A19 session and sign out | ✅ 30 / 30 |

The A17 and A18 browser tests were last run when those milestones were built. They were not run again here.

## 6b. Fresh clone (README steps)

A new copy of the repository was cloned into an empty folder and set up the way the README says.

| Step | Result |
| --- | --- |
| `git clone`, then `npm ci` | ✅ 798 packages installed |
| `.env` made from `.env.example` and filled with the two public values | ✅ |
| `npx tsc --noEmit` | ✅ Passes |
| `npm test` | ✅ 67 / 67 |
| Start the web app and open Home | ✅ All six live categories show. No page errors |

## 7. Android emulator

| Item | Observed |
| --- | --- |
| Device | Android 16 emulator (API 36) with Expo Go |
| App starts | ✅ The bundle built and CampusStore opened |
| Home | ✅ Live categories and images, native tab bar, safe areas look right |
| Account button as a guest | ✅ Opens the account form |

**Not verified on the phone:**

- Typing a sign-in on the emulator. The emulator was very slow on this computer, and keys sent from the command line were dropped or doubled.
- A kept session after closing and opening the app. This needs a real sign-in first.
- A real background and foreground cycle.

These work in the browser test and in the unit tests with fake objects. They are not proven on a phone.

## 8. Secrets

| Check | Result |
| --- | --- |
| `.env` is ignored by git and not tracked | ✅ |
| `.env.example` holds blank placeholders only | ✅ |
| Project address, keys and test passwords searched for in every commit | ✅ None found |
| Test passwords | Only in the local `.env`. Never printed, logged or shown on screen |

## Screenshots

| File | Shows |
| --- | --- |
| [A20-1-cart-signed-in.png](../../demo/screenshots/A20-1-cart-signed-in.png) | Basket with two items and ₹125 while signed in |
| [A20-2-guest-after-logout.png](../../demo/screenshots/A20-2-guest-after-logout.png) | Guest Home after sign out. The cart bar is gone |
| [A20-3-android-home.png](../../demo/screenshots/A20-3-android-home.png) | Home on the Android emulator |
| [A20-4-android-account.png](../../demo/screenshots/A20-4-android-account.png) | Account form on the Android emulator |
