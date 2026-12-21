# Demo scripts

One short video per assignment, 30–60 seconds each. This file lists what is on screen and what to say.

## How to use this file
- Videos are in `demo/videos/`.
- A1 to A5 already have a voice.
- A6 to A20 have captions on screen and no voice yet.
- To add a voice, read the **Say** column while the video plays. Each line is short enough for a normal speaking pace.
- Scenes are listed in the order they appear. For A11 to A20 the video length is given, and each scene lasts about two to five seconds.

## Videos

| Assignment | Video | Length | Voice |
| --- | --- | --- | --- |
| A6 | `A6-database-schema.mp4` | 51 s | Add yours |
| A7 | `A7-seed-and-queries.mp4` | 57 s | Add yours |
| A8 | `A8-data-api-security.mp4` | 51 s | Add yours |
| A9 | `A9-live-categories.mp4` | 52 s | Add yours |
| A10 | `A10-live-products.mp4` | 53 s | Add yours |
| A11 | `A11-cart-foundation.mp4` | 46 s | Add yours |
| A12 | `A12-quantity-selector.mp4` | 44 s | Add yours |
| A13 | `A13-floating-cart-bar.mp4` | 52 s | Add yours |
| A14 | `A14-cart-screen.mp4` | 56 s | Add yours |
| A15 | `A15-complete-shopping-flow.mp4` | 72 s (the brief allows a longer last cart demo) | Add yours |
| A16 | `A16-signup-form.mp4` | 51 s | Add yours |
| A17 | `A17-supabase-auth.mp4` | 45 s | Add yours |
| A18 | `A18-protected-profile.mp4` | 50 s | Add yours |
| A19 | `A19-session-and-logout.mp4` | 55 s | Add yours |
| A20 | `A20-integrated-campusstore.mp4` | 70 s (final demo, 60 to 90 s) | Add yours |

## Assignment 6 · Database schema

| Starts | On screen | Say |
| --- | --- | --- |
| 0:00 | Title card | Assignment 6: the CampusStore database. |
| 0:02 | Supabase Table Editor (your screenshot) | This is my Supabase project. Both tables exist, and Row Level Security is on. |
| 0:10 | schema.sql, with highlights | schema.sql builds both tables. Ids are generated. Names are unique. A price can never be negative. Every product needs a real category. |
| 0:22 | Diagram: one category, many products | One category has many products. Delete restrict stops a used category from being deleted. |
| 0:29 | SQL Editor: constraints (your screenshot) | This query reads the live rules: primary keys, unique name, price check, and the restricted foreign key. |
| 0:38 | Table of check results | schema-checks tries to break every rule. A bad price, a bad category, empty fields and a risky delete are all refused. |
| 0:46 | Closing card | No secrets are in the repo. |

## Assignment 7 · Seed and queries

| Starts | On screen | Say |
| --- | --- | --- |
| 0:00 | Title card | Assignment 7: seed and query. |
| 0:02 | seed.sql, with highlights | seed.sql adds six categories and fifteen products. Each product finds its category by name. Nothing is inserted twice. |
| 0:13 | SQL Editor: all rows (your screenshot) | Here are the rows. Ids start at 2, so the app never assumes an id. |
| 0:20 | Table: products per category | A left join counts products per category. Exam Kits has none, on purpose. |
| 0:28 | SQL Editor: one category (your screenshot) | Query 2 lists one category's products. |
| 0:34 | Tables: under ₹100, search, join | Seven items cost under a hundred rupees. A search for pen finds the gel pens. A join shows category names. |
| 0:44 | Update result and the manual insert | One update changed one image. I also added Highlighter Set by hand in the Table Editor. |
| 0:52 | Closing card | The app is unchanged. The data is ready. |

## Assignment 8 · Data API security

| Starts | On screen | Say |
| --- | --- | --- |
| 0:00 | Title card | Assignment 8: a read-only API. |
| 0:02 | Cards: which keys may go in the app | The app may hold the project URL and the publishable key. The password and secret key stay out. |
| 0:10 | Cards: three layers of access | Three layers decide access: exposure, grants and row policies. All three must say yes. |
| 0:19 | permissions.sql, with highlights | permissions.sql removes everything, grants select only, keeps RLS on, and adds one read policy per table. |
| 0:29 | Postman run: four GET requests | In Postman, with the publishable key, all four read requests return 200. |
| 0:37 | Postman run: denied PATCH | A guest tries to change a price. It is refused with 401, and the price stays 85. |
| 0:46 | Closing card | Read-only by design. No private keys anywhere. |

## Assignment 9 · Live categories

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 9: categories from Supabase. |
| 2 | Home with live categories | Home now loads its categories from my Supabase project. |
| 3 | Search, then clear | Search and clear still work as before. |
| 4 | Open Study Gear, then back | A category opens with the id from the database. |
| 5 | Request error screen | If the server fails, the app shows a clear message. |
| 6 | Empty catalogue screen | If there are no rows, it says so. |
| 7 | Missing settings screen | If the settings file is missing, it explains what to do. |

## Assignment 10 · Live products

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 10: products from Supabase. |
| 2 | Home, open Stationery | Every category and product now comes from the database. |
| 3 | Product grid with 3 items | Products are filtered on the server by category id. |
| 4 | Odd-count grid | With an odd count, the last card keeps its normal width. |
| 5 | Switch chips | Tap a chip to load another category. |
| 6 | Highlighter Set in Study Gear | Highlighter Set was added in the Table Editor. It is not in any code file. |
| 7 | Exam Kits | A category with no products shows a friendly empty message. |
| 8 | Category 9999 | An unknown id shows Category not found. |
| 9 | Request failure | A failed request shows its own error screen. |

## Assignment 11 · Cart foundation

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 11: a shared basket. |
| 2 | Home and a category, tap ADD | One cart provider sits above every screen. |
| 3 | Same product on two screens | The product id decides which row to change. |
| 4 | Add the same product again | It raises the count. It never makes a second row. |

## Assignment 12 · Quantity selector

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 12: a quantity selector. |
| 2 | Tap ADD | ADD turns into minus, a count and plus. |
| 3 | Tap plus twice, minus twice | The count follows every tap. |
| 4 | Count reaches zero | At zero the card shows ADD again. |
| 5 | Narrow screen | The card still fits on a small phone. |

## Assignment 13 · Floating cart bar

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 13: totals in a floating bar. |
| 2 | Empty Home | With an empty basket the bar is hidden. |
| 3 | Add items | The bar shows the item count and the total price. |
| 4 | Move between screens | The same numbers show on Home and in categories. |
| 5 | Remove items | The bar disappears again at zero. |

## Assignment 14 · Cart screen

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 14: the cart screen. |
| 2 | Tap View Cart | Each product is one row, with its line total. |
| 3 | Plus, minus and Remove | I can change a row or remove it. |
| 4 | Clear Cart, then Cancel | Clear asks first. Cancel keeps everything. |
| 5 | Clear Cart, then confirm | Confirming empties the basket. |
| 6 | Empty cart view | An empty cart shows a message and a way back to shopping. |

## Assignment 15 · Complete shopping flow

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 15: the complete flow, tested. |
| 2 | Add from three categories | Three products from three categories. |
| 3 | Cart, adjust, remove | Card, bar and cart always agree. |
| 4 | Reload | A reload empties the basket. It lives in memory only. |
| 5 | Empty, error and not found screens | Each problem has its own message. |
| 6 | Closing caption | The tests found a stale price and a small button. Both are fixed. |

## Assignment 16 · Sign-up and sign-in form

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 16: the account form. |
| 2 | Home account button | Home has an account button. |
| 3 | Blank submit | Every empty field shows an error. |
| 4 | Bad email, short password, no match | The rules are checked on the device. |
| 5 | Switch to Sign in | Sign in needs only an email and a password. |
| 6 | Valid form, then Back | A valid form shows a local message. Nothing is sent yet. |

## Assignment 17 · Supabase Auth connected

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 17: Supabase Auth. |
| 2 | Wrong password | A wrong password shows a clear error. |
| 3 | Offline | With no connection, the message says so. |
| 4 | Real test account, slow request | While waiting, the button is locked. Extra taps are ignored. |
| 5 | Profile opens | Only a real session opens the profile. The email is hidden here. |

## Assignment 18 · Protected profile

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 18: a protected profile. |
| 2 | Guest taps the account icon | A guest is sent to the sign-in form. |
| 3 | Sign in, profile appears | The profile shows the real name, email, initials and date. |
| 4 | Offline, then Retry | Offline shows Retry. Retry works when the network is back. |
| 5 | Invalid session | A bad session shows no private details. |

## Assignment 19 · Session and logout

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 19: session and logout. |
| 2 | Sign in, then reload | After a reopen, I am still signed in. |
| 3 | Add an item | This shopper has one item in the basket. |
| 4 | Sign out | Sign out works on this device and locks the button. |
| 5 | Home after sign out | The basket is cleared. The catalogue still works. |
| 6 | Second account | A second account sees only itself. |
| 7 | Sign out offline | Offline, the device is still signed out, and the message is honest. |

## Assignment 20 · Final integrated demo

| Order | On screen | Say |
| --- | --- | --- |
| 1 | Title card | Assignment 20: the finished CampusStore. |
| 2 | Guest Home | A guest browses the live catalogue. |
| 3 | Add items from two categories | I fill a basket from two categories. |
| 4 | Cart: minus | I edit the basket. The total follows. |
| 5 | Account form, wrong password | A wrong password shows an error. |
| 6 | Correct password, profile | A real sign-in opens the profile from the server. |
| 7 | Back to Home | The basket is still here after sign-in. |
| 8 | Sign out | Logout clears the basket. |
| 9 | Offline category | Offline, a category shows an error in about two seconds. |
| 10 | Category 9999 | An unknown category shows Category not found. |

## Extra live check (optional, not in the videos)

I cannot edit your database, so this one is yours to show:
1. In the Supabase Table Editor, change a category name or a product price.
2. Reload the app.
3. Show the new value on screen.

Also tap **ADD** on a phone or emulator. The "Coming soon" alert does not appear in the web preview.
