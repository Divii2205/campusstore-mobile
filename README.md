# CampusStore

A mobile app for browsing campus essentials. Students can explore stationery, snacks, study gear, bottles and hostel-room basics. CampusStore is built with **Expo**, **React Native**, **Expo Router** and **TypeScript**.

> CampusStore is a **browsing app only**. It has no checkout, cart or payments. The **ADD** button shows a "coming soon" alert for the product.

---

## Table of contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Getting started](#getting-started)
- [Tech stack](#tech-stack)
- [Navigation flow](#navigation-flow)
- [Folder structure](#folder-structure)
- [TypeScript models](#typescript-models)
- [Test scenarios](#test-scenarios)
- [Scope](#scope)
- [Milestones](#milestones)

---

## Features

- **Home screen**
  - A branded header with the tagline and campus delivery location.
  - A controlled search box. **Clear** appears only when the box has text, and a "Searching for: …" preview appears when the trimmed query is not empty.
  - A two-column **Shop by Category** grid built from data.
- **Category browsing:** one dynamic route (`/category/[id]`) serves every category.
- **Product catalog:** a two-column `FlatList` of reusable product cards. Each card shows an image, the name (at most 2 lines), the pack size, the `₹` price and an **ADD** button.
- **Clear edge cases**
  - A valid category with no products shows a friendly empty state (`ListEmptyComponent`).
  - An unknown category id shows a separate **Category not found** screen.
- **Image fallback:** if a remote image fails to load, the card shows the item's initial instead.
- **Tabs:** native **Home / Explore** tabs. Explore lists store timings and pickup points.

## Screenshots

| Home | Category (FlatList) | Empty category |
| --- | --- | --- |
| ![Home](docs/screenshots/home.png) | ![Category](docs/screenshots/category.png) | ![Empty category](docs/screenshots/empty-category.png) |

| Category not found | Explore tab |
| --- | --- |
| ![Category not found](docs/screenshots/category-not-found.png) | ![Explore](docs/screenshots/explore.png) |

## Getting started

**Requirements:** Node.js 20 or later, plus the Expo Go app on your phone or an Android/iOS emulator.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npx expo start
```

When the server starts, choose one of these:

- Scan the QR code with **Expo Go** (Android) or the Camera app (iOS).
- Press `a` to open the Android emulator.
- Press `i` to open the iOS simulator (macOS only).
- Press `w` to open it in a web browser.

Useful scripts:

| Command | Purpose |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm run android` / `npm run ios` / `npm run web` | Start the app on a specific platform |
| `npm run lint` | Run ESLint (`eslint-config-expo`) |
| `npx tsc --noEmit` | Type-check the project |

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Expo SDK 58, React Native |
| Navigation | Expo Router: root `Stack`, native tabs, a dynamic `[id]` route |
| Language | TypeScript in strict mode |
| UI | React Native core components only (`View`, `Text`, `TextInput`, `ScrollView`, `FlatList`, `Image`, `Pressable`, `SafeAreaView`) |
| Styling | `StyleSheet.create`, Flexbox, and shared design tokens in `src/constants/theme.ts` |
| Data | Local, typed mock arrays. There is no backend or storage. |

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)  ── native tab navigator (src/app/(tabs)/_layout.tsx)
│   ├── Home     /          → search + category grid
│   └── Explore  /explore   → store timings & pickup points
└── category/[id]           → pushed on top of the tabs
        ├── valid id, has products → 2-column FlatList of ProductCards
        ├── valid id, no products  → ListEmptyComponent ("Nothing on this shelf yet")
        └── unknown id             → "Category not found" + Back to Home
```

1. On **Home**, tapping a `CategoryCard` calls:
   ```ts
   router.push({ pathname: '/category/[id]', params: { id: category.id } });
   ```
2. The **category screen** reads the id with `useLocalSearchParams<{ id: string }>()`.
3. It looks up the category with `categories.find(...)` and its products with `products.filter(...)`.
4. The header title is `category?.name ?? 'Category'`. The Stack's back button returns to Home.

## Folder structure

```text
src/
├── app/
│   ├── _layout.tsx            # Root Stack navigator
│   ├── (tabs)/
│   │   ├── _layout.tsx        # Native tabs (Home, Explore)
│   │   ├── index.tsx          # Home: header, search, category grid
│   │   └── explore.tsx        # Explore: timings & pickup points
│   └── category/
│       └── [id].tsx           # Dynamic category screen (FlatList)
├── components/
│   ├── CategoryCard.tsx       # Reusable category tile
│   ├── ProductCard.tsx        # Reusable product card with ADD
│   ├── app-tabs.tsx           # Native tab bar (iOS / Android)
│   └── app-tabs.web.tsx       # Tab bar fallback for web
├── constants/
│   └── theme.ts               # Colors, spacing, radius, font sizes
└── data/
    ├── categories.ts          # Category type + 6 categories
    └── products.ts            # Product type + 15 products
```

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // refers to Category.id
  name: string;
  price: number;      // stored as a number; "₹" is added in the UI
  quantity: string;   // pack size, e.g. "Pack of 5", "750 ml"
  image: string;
};
```

Component props:

```ts
type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps  = { product: Product;   onAdd:   (product: Product) => void };
```

**Catalog:** 6 categories and 15 products.

| Category | Products |
| --- | --- |
| Stationery | 3 |
| Snacks & Treats | 3 |
| Study Gear | 3 |
| Bottles & Mugs | 3 |
| Room Essentials | 3 |
| Exam Kits | 0 (used to show the empty state) |

## Test scenarios

| # | Scenario | Steps | Expected result |
| --- | --- | --- | --- |
| 1 | App launch | Run `npx expo start` and open the app | Home shows the header, search box and category grid without crashing |
| 2 | Controlled search | Type `  notebook ` | "Searching for: notebook" appears (trimmed). **Clear** is visible |
| 3 | Clear search | Tap **Clear** | The input empties, and the preview and **Clear** button disappear |
| 4 | Whitespace only | Type only spaces | **Clear** is visible, but no preview appears |
| 5 | Category navigation | Tap each of the 6 category cards | The correct category opens, with its name as the header title |
| 6 | Filtering | Open **Study Gear** | Only the backpack, calculator and headphones are listed |
| 7 | Two-column grid | Open any stocked category | Two cards per row. An odd last card keeps half width |
| 8 | ADD placeholder | Tap **ADD** on "Choco Chip Cookies" | An alert names *Choco Chip Cookies* and says the cart is coming soon. No counter or cart appears |
| 9 | Valid empty category | Open **Exam Kits** | The header shows "0 items in stock" and the empty state says "Nothing on this shelf yet" |
| 10 | Invalid category | Open `/category/999` (on web: `http://localhost:8081/category/999`) | A **404 · Category not found** screen appears with **Back to Home** |
| 11 | Back navigation | Open a category, then press back | You return to Home with the tabs visible |
| 12 | Tabs | Switch between Home and Explore | Both tabs work. Category screens open above the tabs |
| 13 | Small screen | Run on a small-phone emulator | Text stays readable and every screen scrolls |
| 14 | Offline images | Disable the network and reopen | Cards show the item's initial instead of a broken image |

## Scope

The project uses only the concepts from Class 1 and Class 2. These are **out of scope** on purpose:

- authentication
- APIs, fetch or a backend
- databases, AsyncStorage or persistence
- Redux or the Context API
- cart or quantity state
- payments or checkout
- animations
- external UI libraries

## Milestones

Each milestone builds on the previous one in this repository. Each one is tagged in git.

| Tag | Milestone | Summary |
| --- | --- | --- |
| `assignment-1` | Static Home shell | Replaced the Expo starter with the CampusStore Home screen: header, search area and category intro, all styled with StyleSheet and Flexbox. |
| `assignment-2` | Interactive Home + categories | Added the controlled search with clear and preview, a typed category data file, and a reusable `CategoryCard` in a data-driven two-column grid. |
| `assignment-3` | Category navigation | Moved the tabs into a `(tabs)` group under a root Stack, and added the dynamic `category/[id]` screen with `find`-based lookup and a not-found state. |
| `assignment-4` | Products + reusable cards | Added typed product data linked by `categoryId`, a reusable `ProductCard` with a typed `onAdd` callback, and category filtering. |
| `assignment-5` | Complete browsing experience | Replaced ScrollView + map with a two-column `FlatList` (`keyExtractor`, `numColumns`, `columnWrapperStyle`, header and empty components). Added distinct empty and not-found states, screenshots and full documentation. |
