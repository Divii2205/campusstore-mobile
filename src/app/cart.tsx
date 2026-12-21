import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';
import { useCart } from '@/context/CartContext';

/** Placeholder for the cart route. The full screen is built in the next milestone. */
export default function CartScreen() {
  const router = useRouter();
  const { totalItems, totalAmount } = useCart();

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Your cart</Text>
      <Text style={styles.body} testID="cart-placeholder-summary">
        {totalItems} {totalItems === 1 ? 'item' : 'items'} · ₹{totalAmount.toFixed(2)}
      </Text>
      <Text style={styles.note}>The full cart screen is coming in the next step.</Text>
      <Pressable
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>Keep shopping</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    padding: Spacing.xxl,
    backgroundColor: Colors.background,
  },
  title: { color: Colors.text, fontSize: FontSize.heading, fontWeight: '800' },
  body: { color: Colors.text, fontSize: FontSize.title, fontWeight: '700' },
  note: { color: Colors.textMuted, fontSize: FontSize.body, textAlign: 'center' },
  button: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.brand,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xxl,
  },
  buttonText: { color: Colors.textOnBrand, fontSize: FontSize.body, fontWeight: '700' },
  pressed: { opacity: 0.85 },
});
