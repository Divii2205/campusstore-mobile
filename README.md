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

## Current status — Assignment 3: Category navigation

- The root `src/app/_layout.tsx` is a **Stack**. `src/app/(tabs)/_layout.tsx` holds the native **Home / Explore** tabs.
- There is one dynamic route, `src/app/category/[id].tsx`, for every category.
- Home calls `router.push({ pathname: '/category/[id]', params: { id } })` when a category card is tapped.
- The category screen reads `id` with a typed `useLocalSearchParams`, then looks up the category with `categories.find`.
- The header title is `category?.name ?? 'Category'`.
- An unknown id such as `/category/999` shows **Category not found** with a way back to Home.

## Milestone log

| Tag | Milestone | Summary |
| --- | --- | --- |
| `assignment-1` | Static Home shell | Replaced the Expo starter with the CampusStore Home screen: header, search area and category intro, all styled with StyleSheet and Flexbox. |
| `assignment-2` | Interactive Home + categories | Added the controlled search with clear and preview, a typed category data file, and a reusable `CategoryCard` in a data-driven two-column grid. |
| `assignment-3` | Category navigation | Moved the tabs into a `(tabs)` group under a root Stack, and added the dynamic `category/[id]` screen with `find`-based lookup and a not-found state. |
