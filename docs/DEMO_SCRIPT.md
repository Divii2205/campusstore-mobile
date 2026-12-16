# Demo scripts

One short video per assignment, 30–60 seconds each. This file lists what is on screen and what to say.

## How to use this file
- Videos are in `demo/videos/`.
- A1 to A5 already have a voice.
- A6 to A10 have captions on screen and no voice yet.
- To add a voice, read the **Say** column while the video plays. Each line is short enough for a normal speaking pace.
- The times show when each scene starts in the video.

## Videos

| Assignment | Video | Length | Voice |
| --- | --- | --- | --- |
| A6 | `A6-database-schema.mp4` | 51 s | Add yours |
| A7 | `A7-seed-and-queries.mp4` | 57 s | Add yours |
| A8 | `A8-data-api-security.mp4` | 51 s | Add yours |
| A9 | `A9-live-categories.mp4` | 52 s | Add yours |
| A10 | `A10-live-products.mp4` | 53 s | Add yours |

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

## Extra live check (optional, not in the videos)

I cannot edit your database, so this one is yours to show:
1. In the Supabase Table Editor, change a category name or a product price.
2. Reload the app.
3. Show the new value on screen.

Also tap **ADD** on a phone or emulator. The "Coming soon" alert does not appear in the web preview.
