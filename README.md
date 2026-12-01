# CampusStore

A mobile app for browsing campus essentials such as stationery, snacks, study gear, bottles and hostel-room basics. Built with **Expo**, **React Native** and **TypeScript**.

> CampusStore is a browsing app only. It has no checkout, cart or payments.

## Getting started

```bash
npm install
npx expo start
```

Then open the app in **Expo Go** (scan the QR code), an Android emulator (`a`), an iOS simulator (`i`) or a browser (`w`).

## Tech stack

- Expo (SDK 58) with Expo Router
- React Native core components only (`View`, `Text`, `TextInput`, `ScrollView`, `SafeAreaView`)
- TypeScript in strict mode
- `StyleSheet.create` for every style, with shared design tokens in `src/constants/theme.ts`

## Current status — Assignment 4: Product data and reusable cards

- `src/data/products.ts` exports a typed `Product` model and **15 campus products** across 5 categories. Exam Kits has no products yet.
- Every product's `categoryId` matches a real `Category.id`. Prices are stored as numbers and the `₹` symbol is added in the UI.
- A reusable `ProductCard` takes `product: Product` and `onAdd: (product: Product) => void`. It shows the image, the name (at most 2 lines), the pack size, the price and an **ADD** button.
- The category screen uses `products.filter(p => p.categoryId === id)` and renders the cards with `ScrollView` + `map`, using stable keys.
- **ADD** shows a product-specific "cart is coming soon" alert. There is no cart state.
- The "Category not found" handling from Assignment 3 is kept.

## Milestone log

| Tag | Milestone | Summary |
| --- | --- | --- |
| `assignment-1` | Static Home shell | Replaced the Expo starter with the CampusStore Home screen: header, search area and category intro, all styled with StyleSheet and Flexbox. |
| `assignment-2` | Interactive Home + categories | Added the controlled search with clear and preview, a typed category data file, and a reusable `CategoryCard` in a data-driven two-column grid. |
| `assignment-3` | Category navigation | Moved the tabs into a `(tabs)` group under a root Stack, and added the dynamic `category/[id]` screen with `find`-based lookup and a not-found state. |
| `assignment-4` | Products + reusable cards | Added typed product data linked by `categoryId`, a reusable `ProductCard` with a typed `onAdd` callback, and category filtering. |
