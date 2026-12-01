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

## Current status — Assignment 2: Interactive Home and category grid

- Controlled search input (`searchQuery` with `useState`). A **Clear** button appears only when the input has text.
- A "Searching for: …" preview appears when the trimmed query is not empty. Results are not filtered yet.
- `src/data/categories.ts` exports a typed `Category` model and 6 campus categories.
- A reusable `CategoryCard` component takes `category` and `onPress` props and falls back to the category's initial if its image fails to load.
- A two-column category grid is rendered with `categories.map` and `flexWrap`. Tapping a card shows an alert with the category's name.

## Milestone log

| Tag | Milestone | Summary |
| --- | --- | --- |
| `assignment-1` | Static Home shell | Replaced the Expo starter with the CampusStore Home screen: header, search area and category intro, all styled with StyleSheet and Flexbox. |
| `assignment-2` | Interactive Home + categories | Added the controlled search with clear and preview, a typed category data file, and a reusable `CategoryCard` in a data-driven two-column grid. |
