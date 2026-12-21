import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, FontSize, Radius, Shadow, Spacing } from '@/constants/theme';
import { useCart } from '@/context/CartContext';

/** Height of the bar plus its gap. Screens add this much bottom padding so the last item stays reachable. */
export const CART_BAR_SPACE = 96;

type FloatingCartBarProps = {
  /** Extra distance from the bottom, for example the height of a tab bar. */
  bottomOffset?: number;
};

/**
 * A summary of the basket that floats above the catalogue.
 * It shows the number of selected units and the total, and opens the cart screen.
 * It renders nothing when the basket is empty.
 */
export default function FloatingCartBar({ bottomOffset = 0 }: FloatingCartBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { totalItems, totalAmount } = useCart();

  if (totalItems === 0) return null;

  const itemsLabel = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
  const amountLabel = `₹${totalAmount.toFixed(2)}`;

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrap, { bottom: bottomOffset + insets.bottom + Spacing.md }]}>
      <Pressable
        onPress={() => router.push('/cart')}
        accessibilityRole="button"
        accessibilityLabel={`View cart, ${itemsLabel}, ${amountLabel}`}
        testID="floating-cart-bar"
        style={({ pressed }) => [styles.bar, pressed && styles.pressed]}>
        <View style={styles.summary}>
          <Text style={styles.items} testID="cart-bar-items">
            {itemsLabel}
          </Text>
          <Text style={styles.amount} testID="cart-bar-amount">
            {amountLabel}
          </Text>
        </View>
        <View style={styles.action}>
          <Text style={styles.actionText}>View Cart</Text>
          <Text style={styles.arrow}>›</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: Spacing.lg,
    right: Spacing.lg,
    alignItems: 'center',
  },
  bar: {
    width: '100%',
    maxWidth: 520,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.brand,
    borderRadius: Radius.xl,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    ...Shadow.raised,
  },
  pressed: {
    opacity: 0.9,
  },
  summary: {
    gap: 2,
  },
  items: {
    color: Colors.textOnBrand,
    fontSize: FontSize.caption + 1,
    fontWeight: '600',
    opacity: 0.85,
  },
  amount: {
    color: Colors.textOnBrand,
    fontSize: FontSize.title,
    fontWeight: '800',
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.accent,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  actionText: {
    color: Colors.brand,
    fontSize: FontSize.body,
    fontWeight: '800',
  },
  arrow: {
    color: Colors.brand,
    fontSize: FontSize.title,
    fontWeight: '800',
    lineHeight: 20,
  },
});
