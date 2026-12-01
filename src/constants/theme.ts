import { Platform } from 'react-native';

/**
 * CampusStore design tokens.
 *
 * Brand: deep "ink" navy with a highlighter-yellow accent.
 * Surfaces: cool neutral background with white cards, the way most quick-commerce apps do it.
 */
export const Colors = {
  // Brand
  brand: '#14213D',
  brandSoft: '#22335C',
  brandMuted: '#A9B4D0',
  accent: '#FFC531',
  accentSoft: '#FFF4D1',

  // Surfaces
  background: '#F4F5F7',
  surface: '#FFFFFF',
  surfaceMuted: '#F7F8FA',
  border: '#E6E8EC',
  divider: '#EEF0F3',

  // Text
  text: '#111827',
  textMuted: '#6B7280',
  textSubtle: '#9CA3AF',
  textOnBrand: '#FFFFFF',

  // Feedback
  success: '#0C831F',
  successSoft: '#E9F6EC',
  danger: '#D93025',
  dangerSoft: '#FDECEA',
} as const;

/** Soft tile backgrounds used to give each category its own colour. */
export const TileTints = ['#FFF4D1', '#FDE8E8', '#E6F0FF', '#E6F7EE', '#F1E9FF', '#FFEFE3'] as const;

export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const Radius = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;

export const FontSize = {
  micro: 11,
  caption: 12,
  body: 14,
  bodyLarge: 16,
  title: 18,
  heading: 22,
  display: 28,
} as const;

/** Elevation styles (React Native `boxShadow` works on iOS, Android and web). */
export const Shadow = {
  card: { boxShadow: '0px 1px 3px rgba(17, 24, 39, 0.06), 0px 4px 12px rgba(17, 24, 39, 0.04)' },
  raised: { boxShadow: '0px 6px 20px rgba(20, 33, 61, 0.18)' },
} as const;

/** Extra bottom space so scrollable content is not hidden behind the tab bar. */
export const BottomTabInset = Platform.select({ ios: 50, android: 80, web: 88 }) ?? 0;
