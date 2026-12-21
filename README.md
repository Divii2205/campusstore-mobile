<div align="center">

<img src="docs/assets/hero.png" alt="CampusStore — campus essentials, one tap away" width="100%" />

# CampusStore

**A mobile app for browsing campus essentials, built for students.**

[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)](https://docs.expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Expo Router](https://img.shields.io/badge/Expo%20Router-typed%20routes-14213D)](https://docs.expo.dev/router/introduction/)
[![Platforms](https://img.shields.io/badge/platforms-Android%20%7C%20iOS%20%7C%20Web-FFC531)](#getting-started)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

[Overview](#overview) ·
[Features](#features) ·
[Screenshots](#screenshots) ·
[Getting started](#getting-started) ·
[Architecture](#architecture) ·
[Quality](#quality) ·
[Releases](#releases--submissions)

</div>

---

## Overview

CampusStore helps students find stationery, snacks, study gear, bottles and hostel-room basics. They can browse the catalog, check pack sizes and prices, and know what's in stock before walking to a pickup point between classes.

| | |
| --- | --- |
| **Product type** | A shopping app with an in-memory basket. There is no checkout and no payment. |
| **Audience** | Students on North Campus |
| **Platforms** | Android and iOS through Expo Go or a native build. Web is supported for previews. |
| **Data** | Live from a Supabase (PostgreSQL) backend. The public API is read-only. |
| **Status** | All 20 milestones delivered (see [Releases](#releases--submissions)). Final demo: [A20 video](demo/videos/A20-integrated-campusstore.mp4) |

## Features

| Area | What it does |
| --- | --- |
| 🏠 **Home** | A branded header with the pickup location and pickup time (ETA). A sticky search bar. A swipeable row of promo banners. A 3-column category grid that loads from Supabase. |
| 🔎 **Search** | A controlled input with an inline clear (✕) button that appears only while there is text. A live "Searching for: …" preview of the trimmed query. |
| ☁️ **Live catalogue** | Categories and products load from Supabase. Home and the category screen each have loading, error and empty views. A missing `.env` shows a readable message. |
| 🗂️ **Categories** | One dynamic route, `/category/[id]`. Category chips let you switch categories without leaving the screen. A header shows the item count. |
| 🛍️ **Catalog** | A two-column `FlatList` of reusable product cards filled from the database. Each card shows the image, name, pack size, `₹` price and **ADD**. An odd count keeps every card the same width. |
| 🛒 **Cart** | **ADD** becomes a minus, count and plus selector. A floating bar shows the items and the total. A cart screen lists every row with line totals, remove and a confirmed clear. The basket is shared by every screen and lives in memory. |
| 👤 **Accounts** | An account button on Home opens one screen for sign up and sign in. Inputs are checked on the device. Supabase Auth creates the account or signs the shopper in. Only a real session counts as signed in. The profile shows the real name, email, initials and join date from the server, with safe fallbacks. The session is kept between launches by the SDK. Sign out works on this device and clears the basket. |
| 🧭 **Edge cases** | Offline reads fail in about two seconds with a clear message. Four different views: loading, a request error, a valid empty category (*Restocking soon*) and *404 · Category not found* for an unknown id. |
| 🖼️ **Image fallback** | If a remote image fails to load, the card shows the item's initial instead of a broken image. |
| ℹ️ **Explore** | Store timings with an open/closed status, 3 pickup points with walking times, and how the service works. |
| 🎨 **Brand** | A custom app icon, adaptive Android icon, splash screen and favicon. A single token-based design system. |

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/assets/screenshots/home.png" width="220" alt="Home" /><br /><sub><b>Home</b></sub></td>
    <td align="center"><img src="docs/assets/screenshots/search.png" width="220" alt="Search" /><br /><sub><b>Controlled search</b></sub></td>
    <td align="center"><img src="docs/assets/screenshots/category.png" width="220" alt="Category" /><br /><sub><b>Category catalog</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/assets/screenshots/empty-category.png" width="220" alt="Empty category" /><br /><sub><b>Valid, empty category</b></sub></td>
    <td align="center"><img src="docs/assets/screenshots/category-not-found.png" width="220" alt="Category not found" /><br /><sub><b>Unknown category id</b></sub></td>
    <td align="center"><img src="docs/assets/screenshots/explore.png" width="220" alt="Explore" /><br /><sub><b>Explore tab</b></sub></td>
  </tr>
</table>

Final milestone (A20), from the real project:

<table>
  <tr>
    <td align="center"><img src="demo/screenshots/A20-1-cart-signed-in.png" width="220" alt="Basket while signed in" /><br /><sub><b>Basket, signed in</b></sub></td>
    <td align="center"><img src="demo/screenshots/A20-2-guest-after-logout.png" width="220" alt="Guest after sign out" /><br /><sub><b>Guest after sign out</b></sub></td>
    <td align="center"><img src="demo/screenshots/A20-3-android-home.png" width="220" alt="Home on Android" /><br /><sub><b>Home on an Android emulator</b></sub></td>
    <td align="center"><img src="demo/screenshots/A20-4-android-account.png" width="220" alt="Account form on Android" /><br /><sub><b>Account form on Android</b></sub></td>
  </tr>
</table>

## Getting started

### Prerequisites

| Tool | Version |
| --- | --- |
| Node.js | 20 LTS or later |
| npm | 10 or later |
| Device | The [Expo Go](https://expo.dev/go) app, an Android emulator, or an iOS simulator (macOS only) |

### Install and run

```bash
git clone https://github.com/Divii2205/campusstore-mobile.git
cd campusstore-mobile
npm install
cp .env.example .env     # then fill in your own Supabase values (see below)
npx expo start
```

### Connect to Supabase

The app reads its categories from your own Supabase project.

| Step | What to do |
| --- | --- |
| 1 | Create a free project at [supabase.com](https://supabase.com/). Keep **Enable Data API** on. Turn **off** "Grant API access to new tables automatically". Turn **on** "Enable RLS on new tables automatically". |
| 2 | Open **SQL Editor** and run these files from `database/`, in this order: `schema.sql`, then `seed.sql`, then `permissions.sql`. (`schema-checks.sql` and `queries.sql` are optional exercises.) |
| 3 | For accounts: open **Authentication → Sign In / Providers → Email**. Email sign-in is on by default. By default Supabase asks new users to confirm their email first. The app handles that and tells the shopper to confirm. To test sign-up with throw-away addresses, switch **Confirm email** off, and switch it back on afterwards. |
| 4 | Copy `.env.example` to `.env` |
| 5 | Set `EXPO_PUBLIC_SUPABASE_URL` to your project URL (`https://<project-ref>.supabase.co`, with no `/rest/v1` at the end) |
| 6 | Set `EXPO_PUBLIC_SUPABASE_KEY` to your **publishable** key (starts with `sb_publishable_`) |
| 7 | Restart Expo. The settings are read when the app starts. |

Never put the secret key or the database password in `.env`. If the settings are missing, Home shows a message that says what to add.

A fresh setup that follows these steps shows the live catalogue: 6 categories, with *Exam Kits* empty on purpose.

When the dev server is running, use one of these:

- Scan the QR code with **Expo Go**.
- Press `a` for Android.
- Press `i` for iOS.
- Press `w` for web.

### Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm run android` · `npm run ios` · `npm run web` | Start the app on a specific platform |
| `npm run lint` | Run ESLint with `eslint-config-expo` |
| `npx tsc --noEmit` | Type-check the project in strict mode |
| `npm test` | Run all logic tests: basket and form rules (no device or network needed) |
| `npm run test:cart` | Run the basket logic tests only |

## Architecture

### Navigation

```text
Root Stack ─ src/app/_layout.tsx
├── (tabs) ─ native tab navigator ─ src/app/(tabs)/_layout.tsx
│   ├── Home      /           search · promos · live category grid
│   └── Explore   /explore    timings · pickup points · how it works
├── signup                    account form: Sign up and Sign in, calls Supabase Auth
├── profile                   asks the server who you are: name, email, initials, join date (guests go to signup)
├── cart                      the basket: rows, line totals, remove, confirmed clear, empty view
└── category/[id]             pushed above the tabs; back returns to Home
        ├── loading                  →  spinner
        ├── request failed           →  error view  ("Couldn’t load this category")
        ├── id found, products > 0   →  two-column FlatList of ProductCards
        ├── id found, products = 0   →  ListEmptyComponent  ("Restocking soon")
        └── id not found             →  404 view  ("Category not found")
```

| Step | Implementation |
| --- | --- |
| Open a category | `router.push({ pathname: '/category/[id]', params: { id: category.id } })` |
| Read the route parameter | `const { id } = useLocalSearchParams<{ id: string }>()` |
| Get the category | `supabase.from('category').select(...).eq('id', id).maybeSingle()` |
| Get its products | `supabase.from('products').select(...).eq('category_id', id)` |
| Run both together | `Promise.all([categoryRequest, productsRequest])` |
| Fetch again for a new id | The effect depends on `[id]` |
| Header title | `category?.name ?? 'Category'` |
| Switch category in place | `router.setParams({ id })` from the category chips |

### State and data flow

```text
                    ┌──────────────────────────────┐
                    │ Supabase (PostgreSQL + Auth) │
                    └──────┬────────────────┬──────┘
          read-only API    │                │   Auth API
     (guest and signed in) │                │   (sign up, sign in, user, sign out)
                           ▼                ▼
   Home · Category screens             Account form · Profile
   state kept inside each screen       state kept inside each screen
   (loading · error · empty · rows)    (pending · error · notice · user)
                           │                │
                           ▼                ▼
                 CartProvider  ◄──── sign out calls clearCart()
                 items: CartItem[]   (in memory only)
                           │
                           ▼
            totals worked out from items → FloatingCartBar · Cart screen
```

| What | Where it lives | Survives closing the app? |
| --- | --- | --- |
| Catalogue rows | Screen state, fetched from Supabase each time | No. It is fetched again |
| Basket | `CartProvider` (memory) | No. It is meant to reset |
| Session | The Supabase SDK (AsyncStorage on a phone, browser storage on the web) | Yes |
| Profile details | Asked from the server whenever the profile opens | No. It is asked again |

### Auth flow

```text
Guest taps the account button ─► /profile ─► no session? ─► /signup (Sign up or Sign in)
                                                │
                                      session found ─► ask the server who the user is
                                                         ├─ answer ok ─► show the profile
                                                         ├─ network error ─► message + Retry
                                                         └─ server rejects the session ─► remove it, show "session ended" and a Sign in button

/signup ─► Supabase signUp / signInWithPassword
            ├─ real session returned ─► clear passwords ─► /profile
            ├─ user but no session   ─► "confirm your email" message (stay on the form)
            └─ error                 ─► readable message (stay on the form)

Profile ─► Sign out (this device) ─► clear the basket ─► /signup
```

| Rule | Why |
| --- | --- |
| Only a real session counts as signed in | A user without a session must never open the profile |
| The screen guards are only for convenience | The database permissions are the real protection |
| Messages are honest | If the server cannot be reached, the app says the device is signed out and the server was not told |

Full notes: [docs/AUTH.md](docs/AUTH.md).

### Project structure

```text
campusstore-mobile/
├── assets/images/              App icon, adaptive icon layers, splash, favicon, tab icons
├── docs/
│   ├── assets/                 README imagery (hero, screenshots)
│   ├── AUTH.md                 Sessions, sign out, and why this is not production security
│   ├── CART.md                 How the basket works: state, actions, totals
│   ├── DEMO_SCRIPT.md          What to show and say in each demo video
│   ├── SUBMISSION.md           Submission record for each milestone
│   ├── TESTING.md              QA test plan and latest results
│   ├── evidence/               Test evidence for each Week 3 and Week 4 milestone
│   └── postman/                Postman collection for the Data API checks
├── src/
│   ├── app/                    Routes (Expo Router, file-based)
│   │   ├── _layout.tsx         Root Stack
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx     Native tabs
│   │   │   ├── index.tsx       Home
│   │   │   └── explore.tsx     Explore
│   │   ├── category/[id].tsx   Dynamic category screen
│   │   ├── cart.tsx            Cart screen
│   │   ├── signup.tsx          Sign-up and sign-in form
│   │   └── profile.tsx         Profile screen
│   ├── components/             Reusable UI
│   │   ├── AccountIcon.tsx
│   │   ├── CartRow.tsx
│   │   ├── CategoryCard.tsx
│   │   ├── FloatingCartBar.tsx
│   │   ├── ProductCard.tsx
│   │   ├── SectionHeader.tsx
│   │   ├── SearchIcon.tsx
│   │   └── app-tabs(.web).tsx
│   ├── constants/theme.ts      Design tokens: colour, spacing, radius, type, elevation
│   ├── auth/                   validation.ts (form rules) · authMessages.ts (reads Auth answers) · authService.ts (the Auth calls) · profileRules.ts (what the profile shows) · autoRefresh.ts (token refresh with the app state)
│   ├── context/                CartContext.tsx (provider and hook) · cartLogic.ts (pure basket rules)
│   ├── types/                  category.ts · product.ts · cart.ts
│   └── data/promotions.ts      Promo banner content (not catalogue data)
├── database/                   SQL: schema, seed, queries, permissions
├── tests/                      Basket logic tests (npm run test:cart)
├── utils/supabase.ts           Supabase client (publishable key only)
├── .env.example                Blank settings to copy into .env
├── CHANGELOG.md
└── README.md
```

### Cart and shared state

```text
_layout.tsx
└── CartProvider                 one basket for the whole app (useState, in memory)
    ├── ProductCard              ADD or − count +        reads getProductCount(id)
    ├── FloatingCartBar          items and total         reads totalItems, totalAmount
    └── cart screen              rows and footer         reads items and the totals
```

| Idea | How |
| --- | --- |
| One source of truth | `items: CartItem[]` is the only stored basket state. |
| Derived totals | `totalItems` and `totalAmount` are worked out with `reduce` every time. They are never stored. |
| Identity | A row is found by product id, never by name. |
| Pack size and count | `product.quantity` is the pack size label. `CartItem.count` is how many were picked. |
| Updates | Functional and immutable. Fast taps never lose a count. |
| Reset | The basket is in memory, so a restart empties it. |

Full notes: [docs/CART.md](docs/CART.md).

### Data model

```ts
// src/types/category.ts
export type Category = {
  id: string;   // database id, converted to a string
  name: string;
  image: string;
};

// src/types/product.ts
export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string; // foreign key → category.id
  quantity: string;    // pack size, e.g. "Pack of 5", "750 ml"
  price: number;       // rupees, numeric; "₹" is added in the UI
};
```

The database returns numeric ids. The app converts them to strings once, when it stores the rows, and converts `price` to a number.

| Catalogue | Count | Notes |
| --- | --- | --- |
| Categories | 6 | Stationery, Snacks & Treats, Study Gear, Bottles & Mugs, Room Essentials, Exam Kits |
| Products | 16 | 15 from `seed.sql` and 1 added by hand. Every product points to a real category. |
| Empty category | 1 | *Exam Kits* has no products on purpose, to show the empty state |

### Component contracts

```ts
type CategoryCardProps = { category: Category; onPress: (category: Category) => void; tint?: string };
type ProductCardProps  = { product: Product;   onAdd:   (product: Product) => void };
```

### Design system

All visual values come from `src/constants/theme.ts`. No screen hard-codes colours or spacing.

| Token group | Examples |
| --- | --- |
| Colours | `brand #14213D` · `accent #FFC531` · `background #F4F5F7` · `success #0C831F` |
| Spacing | 4-pt scale: `xs 4` → `xxxl 32` |
| Radius | `sm 8` · `md 12` · `lg 16` · `xl 20` · `pill` |
| Type | `caption 12` · `body 14` · `title 18` · `heading 22` · `display 28` |
| Elevation | `Shadow.card` and `Shadow.raised`, using the cross-platform `boxShadow` |

## Backend

The catalogue lives in a hosted PostgreSQL database on [Supabase](https://supabase.com/). The app has no local catalogue data. Every category and product comes from the database.

| Part | Source |
| --- | --- |
| Home categories | Supabase |
| Category details and products | Supabase |
| Promo banners | Static content in the app. Each one finds its category by name. |

### Database relationship

One category has many products. A product must always belong to a real category.

```text
category (1) ──────< products (many)
   id  ◄──────────── category_id
```

| Table | Columns |
| --- | --- |
| `category` | `id` (identity, primary key) · `name` (unique, not null) · `image` (not null) · `created_at` (default `now()`) |
| `products` | `id` (identity, primary key) · `name` · `image` · `quantity` (text label) · `price` (numeric, never negative) · `category_id` (required, foreign key to `category.id`) |

| Rule | Enforced by |
| --- | --- |
| No product without a category | `category_id NOT NULL` |
| No product for a category that does not exist | Foreign key |
| A category that still has products cannot be deleted | `ON DELETE RESTRICT` |
| No negative price | `CHECK (price >= 0)` |
| Row Level Security is on for both tables | `ENABLE ROW LEVEL SECURITY` (no policies yet, so the public API sees nothing) |

### Database scripts

| File | Purpose |
| --- | --- |
| [`database/schema.sql`](database/schema.sql) | Creates both tables and turns RLS on. Safe to run again. |
| [`database/schema-checks.sql`](database/schema-checks.sql) | Tries to break each rule and shows the result of every check |
| [`database/seed.sql`](database/seed.sql) | Loads 6 categories and 15 products. Safe to run again, and ids are never assumed. |
| [`database/queries.sql`](database/queries.sql) | 7 SQL exercises: list, filter, search, sort, join, count and a targeted update |
| [`database/permissions.sql`](database/permissions.sql) | Read-only grants and one `SELECT` policy per table, plus queries that verify them |

### Security model

The catalogue is public to read. Nobody using the public API can change it.

| Layer | Job | Setting |
| --- | --- | --- |
| Table exposure | Does the API serve the table? | `public` schema is exposed. Tables are not granted automatically. |
| Grants | Which actions may a role run? | `anon` and `authenticated` get `SELECT` only |
| RLS policies | Which rows may the role see? | One `SELECT` policy per table. No write policies. |

- The app uses the **publishable key** only. It is safe in the app because it only identifies the project.
- The **secret key** and the **database password** never go in the app or in git. `.env` is ignored, and `.env.example` holds blank placeholders.
- A guest PATCH of a product price is refused with `401 · permission denied for table products`, and the price stays the same.
- Test it yourself: import [the Postman collection](docs/postman/CampusStore-Data-API.postman_collection.json) and fill in `project_url` and `publishable_key`.

Evidence: [A6 schema](docs/evidence/A6-schema.md) · [A7 seed and queries](docs/evidence/A7-seed-and-queries.md) · [A8 Data API security](docs/evidence/A8-data-api.md) · [A9 live categories](docs/evidence/A9-live-categories.md) · [A10 live products](docs/evidence/A10-live-products.md).

## Quality

| Check | Command | Status |
| --- | --- | --- |
| Type safety | `npx tsc --noEmit` | ✅ Passing |
| Lint | `npm run lint` | ✅ Passing |
| Android bundle | `npx expo export --platform android` | ✅ Builds |
| UI flows, local data (A1–A5) | Scripted; see [docs/TESTING.md](docs/TESTING.md) | ✅ 17 / 17 passing |
| Live Home categories (A9) | Scripted, real Supabase project | ✅ 16 / 16 passing |
| Live category products (A10) | Scripted, real Supabase project | ✅ 29 / 29 passing |
| Basket logic (A11–A15) | `npm run test:cart` | ✅ 26 / 26 passing |
| Form, Auth, profile and session rules (A16–A19) | `npm test` (41 account tests, 67 in all) | ✅ 67 / 67 passing |
| Account form in a browser (A16) | Scripted, phone-size window | ✅ 23 / 23 at A16 (see note in docs/TESTING.md) |
| Supabase Auth, live (A17) | Scripted, real Supabase project | ✅ 26 / 26 passing |
| Protected profile, live (A18) | Scripted, real Supabase project | ✅ 28 / 28 passing |
| Session and sign out, live (A19) | Scripted, real Supabase project | ✅ 30 / 30 passing |
| Cart regression matrix (A15) | Scripted, real Supabase project | ✅ 30 / 30 passing (27 / 30 before two fixes) |
| Integrated milestone (A20) | Scripted, real Supabase project, two copies of the app | ✅ 22 / 22 passing (21 / 22 before one fix) |
| Account screens at 320 px and 390 px (A20) | Scripted audit | ✅ 8 / 8 passing |
| Catalogue permissions for guest and signed-in roles (A20) | Direct API calls | ✅ Reads allowed, updates refused (401 and 403) |
| Android emulator launch (A20) | Expo Go, Android 16 | ✅ Opens. Typed sign-in not tested there |
| Database rules (A6–A8) | SQL checks and Postman; see [docs/evidence](docs/evidence/) | ✅ Passing |

### Test scenarios

| Scenario | Expected result |
| --- | --- |
| Open each category | Only that category's products show, and the header count matches |
| Open a category with no products | "Restocking soon" |
| Open `/category/9999` | "Category not found" |
| Turn off the network, then open a category | A readable error, not a crash |
| Switch categories with the chips, then press Back | The right products show and Back works |
| Odd number of products | All cards are the same width and the count is correct |
| Tap **ADD**, then plus and minus | The count follows. At zero the card shows **ADD** again. |
| Add from two categories, open the cart | Rows, line totals, bar and cart footer all agree |
| Remove a row, or clear the cart (and cancel once) | Only that row goes. Clear asks first. An empty cart shows no total. |
| Reload the page | The basket is empty again (it is kept in memory only) |
| Change a product in the Table Editor, then reopen its category | The change shows without a code change |

### Test matrix (observed in A20)

| Case | Result |
| --- | --- |
| Missing configuration | Readable setup message on Home, sign-up and profile |
| Offline catalogue | "Couldn’t load this category" in about 2 seconds |
| Offline sign-in | "Could not reach the server". Stays on the form |
| Invalid category (`/category/9999`) | "Category not found" |
| Invalid credentials | Clear error. No navigation |
| Sign-up with no session | "Not signed in yet" message. The profile never opens |
| Session restart | Same account after a fresh load |
| Two users, one device | The second user sees only their own profile and an empty basket |
| Guest and signed-in reads | 200 with 6 categories and 16 products for both roles |
| Update by guest and by signed-in user | 401 and 403. Price unchanged |

Details and the steps: [docs/evidence/A20-integrated-milestone.md](docs/evidence/A20-integrated-milestone.md).

### Known limitations

- Product photos are Unsplash links. If the network or a link fails, the card shows the item's initial.
- The basket lives in memory. Closing or reloading the app empties it.
- Basket prices are refreshed when a category loads or a product is added again.
- The session is kept by the SDK in AsyncStorage (phone) or browser storage (web). This is a classroom setup, not a complete production security solution. See [docs/AUTH.md](docs/AUTH.md).
- On the Android emulator the app opens and shows the live catalogue and the account form. Typing a sign-in there was not possible (the emulator was too slow for command-line typing), so a kept session after closing the app and a real background cycle are tested only with fake objects and in the browser.
- Layout was measured in the web preview at 320 px and 390 px, and looked at on one emulator screen size.
- Catalogue reads are not retried. A dropped connection shows the error at once, and the shopper goes back and tries again.
- Test accounts and an unconfirmed address created while testing remain in the Supabase project and can be deleted in the dashboard.

### Scope

The project stays within the course syllabus (Weeks 1 to 5). These are out of scope on purpose:

- storage uploads and realtime updates
- a custom backend server
- Redux or any state library (the basket uses the Context API)
- saving the basket on the device
- payments, checkout or orders
- a real product search screen
- third-party UI libraries

## Releases & submissions

Each milestone builds on the previous one in this repository and is marked with a git tag. Full notes are in [CHANGELOG.md](CHANGELOG.md). Submission details (screenshots, demo video and change summary) are recorded in [docs/SUBMISSION.md](docs/SUBMISSION.md).

| Milestone | Tag | Scope | Demo |
| --- | --- | --- | --- |
| A1 · Static Home shell | [`assignment-1`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-1) | Header, search area, category intro; StyleSheet + Flexbox | [▶ Watch](demo/videos/A1-static-home-shell.mp4) |
| A2 · Interactive Home | [`assignment-2`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-2) | Controlled search, typed categories, reusable `CategoryCard` grid | [▶ Watch](demo/videos/A2-interactive-home.mp4) |
| A3 · Category navigation | [`assignment-3`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-3) | Root Stack + tabs, dynamic `category/[id]`, not-found handling | [▶ Watch](demo/videos/A3-category-navigation.mp4) |
| A4 · Products | [`assignment-4`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-4) | Typed products, `filter` by category, reusable `ProductCard` | [▶ Watch](demo/videos/A4-products.mp4) |
| A5 · Complete experience | [`assignment-5`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-5) | Two-column `FlatList`, empty and invalid states, product-grade UI, docs | [▶ Watch](demo/videos/A5-complete-experience.mp4) |
| A6 · Database schema | [`assignment-6`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-6) | Supabase project, `category` and `products` tables, keys, constraints, RLS on | [▶ Watch](demo/videos/A6-database-schema.mp4) |
| A7 · Seed and queries | [`assignment-7`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-7) | 6 categories and 15+ products loaded by SQL, 7 query exercises, one targeted update | [▶ Watch](demo/videos/A7-seed-and-queries.mp4) |
| A8 · Data API security | [`assignment-8`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-8) | Read-only grants, RLS read policies, Postman checks, denied guest write | [▶ Watch](demo/videos/A8-data-api-security.mp4) |
| A9 · Live categories | [`assignment-9`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-9) | Supabase SDK, `.env`, live Home categories with loading, error and empty states | [▶ Watch](demo/videos/A9-live-categories.mp4) |
| A10 · Live products | [`assignment-10`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-10) | Server-filtered products with `eq`, `maybeSingle` and `Promise.all`; five distinct views; odd-count grid fix; local data removed | [▶ Watch](demo/videos/A10-live-products.mp4) |
| A11 · Cart foundation | [`assignment-11`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-11) | Shared `CartProvider` above the routes, typed `CartItem`, immutable `addToCart`, 5 logic tests | [▶ Watch](demo/videos/A11-cart-foundation.mp4) |
| A12 · Quantity selector | [`assignment-12`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-12) | ADD becomes minus, count and plus; `decrementQuantity` removes the row at zero; 11 logic tests | [▶ Watch](demo/videos/A12-quantity-selector.mp4) |
| A13 · Floating cart bar | [`assignment-13`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-13) | Derived totals with `reduce`, reusable `FloatingCartBar` on Home and categories, `/cart` route, 16 logic tests | [▶ Watch](demo/videos/A13-floating-cart-bar.mp4) |
| A14 · Cart screen | [`assignment-14`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-14) | `FlatList` cart with line totals, remove, confirmed clear, empty state, 21 logic tests | [▶ Watch](demo/videos/A14-cart-screen.mp4) |
| A15 · Complete shopping flow | [`assignment-15`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-15) | Three-product flow, 30-check regression matrix, stale-price bug fixed, `docs/CART.md` | [▶ Watch](demo/videos/A15-complete-shopping-flow.mp4) |
| A16 · Sign-up and sign-in form | [`assignment-16`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-16) | Controlled form, validation rules, account button on Home, no network yet | [▶ Watch](demo/videos/A16-signup-form.mp4) |
| A17 · Supabase Auth connected | [`assignment-17`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-17) | signUp and signInWithPassword, session-only success, pending guard, error messages | [▶ Watch](demo/videos/A17-supabase-auth.mp4) |
| A18 · Protected profile | [`assignment-18`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-18) | getSession then getUser, safe fallbacks, offline Retry, invalid-session handling | [▶ Watch](demo/videos/A18-protected-profile.mp4) |
| A19 · Session persistence and logout | [`assignment-19`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-19) | SDK-kept session, AppState refresh, local sign-out, basket cleared, honest failures, docs/AUTH.md | [▶ Watch](demo/videos/A19-session-and-logout.mp4) |
| A20 · Integrated CampusStore milestone | [`assignment-20`](https://github.com/Divii2205/campusstore-mobile/tree/assignment-20) | Full guest-to-logout flow, read-only permissions checked for both roles, observed test matrix, fail-fast reads, emulator launch, setup and diagrams in the README | [▶ Watch](demo/videos/A20-integrated-campusstore.mp4) |

## License

Released under the [MIT License](LICENSE).
