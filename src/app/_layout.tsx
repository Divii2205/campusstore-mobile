import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { bindAutoRefresh } from '@/auth/autoRefresh';
import { Colors } from '@/constants/theme';
import { CartProvider } from '@/context/CartContext';
import { supabase } from '../../utils/supabase';

/**
 * Root navigator: a Stack that holds the tab group and the category detail screen.
 * Category screens are pushed on top of the tabs, so the back button returns to Home.
 * CartProvider wraps the whole Stack once, so the basket belongs to the app and not to one screen.
 */
export default function RootLayout() {
  // On a phone, tell the SDK when the app is in front or behind so it refreshes the token only while visible.
  // The browser handles this itself. The listener is removed when the layout unmounts.
  useEffect(() => {
    if (Platform.OS === 'web' || !supabase) return;
    return bindAutoRefresh(AppState, supabase.auth);
  }, []);

  return (
    <CartProvider>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.surface },
          headerTintColor: Colors.brand,
          headerTitleStyle: { fontWeight: '800', color: Colors.text },
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: Colors.background },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category/[id]" options={{ title: 'Category' }} />
        <Stack.Screen name="cart" options={{ title: 'Your cart' }} />
        <Stack.Screen name="signup" options={{ title: 'Account' }} />
        <Stack.Screen name="profile" options={{ title: 'Profile' }} />
      </Stack>
    </CartProvider>
  );
}
