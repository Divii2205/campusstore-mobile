import { Platform } from 'react-native';

/**
 * CampusStore design tokens.
 * A "notebook and highlighter" palette: deep ink navy, highlighter yellow
 * and a warm paper background.
 */
export const Colors = {
  ink: '#1E2A4A',
  inkSoft: '#2F3E66',
  highlighter: '#F2B705',
  highlighterSoft: '#FFF1C2',
  paper: '#FFF8EC',
  card: '#FFFFFF',
  text: '#1F2430',
  textMuted: '#5F6675',
  textOnInk: '#FFFFFF',
  textOnInkMuted: '#C9D1E8',
  border: '#E8DFCC',
  success: '#2E7D4F',
  danger: '#B3261E',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 18,
  pill: 999,
} as const;

export const FontSize = {
  caption: 12,
  body: 14,
  bodyLarge: 16,
  title: 20,
  heading: 26,
} as const;

/** Extra bottom space so scrollable content is not hidden behind the tab bar. */
export const BottomTabInset = Platform.select({ ios: 50, android: 80, web: 80 }) ?? 0;
