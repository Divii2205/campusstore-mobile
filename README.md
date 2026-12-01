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

## Current status — Assignment 1: Static Home shell

- Header with the app name, the tagline "Ready for your next class", and the campus delivery location in a horizontal (`flexDirection: 'row'`) layout
- Search area with an informative placeholder (uncontrolled for now)
- Scrollable "Shop by Category" section with introductory text
- Safe-area aware layout; every string is rendered inside `<Text>`

## Milestone log

| Tag | Milestone | Summary |
| --- | --- | --- |
| `assignment-1` | Static Home shell | Replaced the Expo starter with the CampusStore Home screen: header, search area and category intro, all styled with StyleSheet and Flexbox. |
