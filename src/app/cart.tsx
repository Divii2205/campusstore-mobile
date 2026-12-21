import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CartRow from '@/components/CartRow';
import { Colors, FontSize, Radius, Shadow, Spacing } from '@/constants/theme';
import { useCart } from '@/context/CartContext';

/**
 * The cart screen. Every number comes from the shared basket,
 * so it always agrees with the product cards and the floating bar.
 */
export default function CartScreen() {
  const router = useRouter();
  const { items, totalItems, totalAmount, addToCart, decrementQuantity, removeFromCart, clearCart } =
    useCart();
  // The clear confirmation is local screen state. It is not part of the basket.
  const [confirmingClear, setConfirmingClear] = useState(false);

  const startShopping = () => router.dismissTo('/');

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.empty} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Your cart' }} />
        <View style={styles.emptyIcon}>
          <Text style={styles.emptyEmoji}>🛒</Text>
        </View>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptyBody}>
          Add a few things from the catalogue and they will show up here.
        </Text>
        <Pressable
          onPress={startShopping}
          accessibilityRole="button"
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
          <Text style={styles.primaryButtonText}>Start Shopping</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: 'Your cart' }} />
      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id}
        renderItem={({ item }) => (
          <CartRow
            item={item}
            onIncrease={() => addToCart(item.product)}
            onDecrease={decrementQuantity}
            onRemove={removeFromCart}
          />
        )}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <View style={styles.totals}>
          <View>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalMeta} testID="cart-footer-meta">
              {totalItems} {totalItems === 1 ? 'item' : 'items'} · {items.length}{' '}
              {items.length === 1 ? 'product' : 'products'}
            </Text>
          </View>
          <Text style={styles.totalAmount} testID="cart-footer-total">
            ₹{totalAmount.toFixed(2)}
          </Text>
        </View>

        {confirmingClear ? (
          <View style={styles.confirm} accessibilityRole="alert">
            <Text style={styles.confirmTitle}>Clear all items?</Text>
            <Text style={styles.confirmBody}>This removes everything from your cart.</Text>
            <View style={styles.confirmActions}>
              <Pressable
                onPress={() => setConfirmingClear(false)}
                accessibilityRole="button"
                accessibilityLabel="Cancel clearing the cart"
                style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
                <Text style={styles.secondaryButtonText}>Cancel</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  clearCart();
                  setConfirmingClear(false);
                }}
                accessibilityRole="button"
                accessibilityLabel="Confirm clear cart"
                style={({ pressed }) => [styles.dangerButton, pressed && styles.pressed]}>
                <Text style={styles.dangerButtonText}>Clear Cart</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <Pressable
            onPress={() => setConfirmingClear(true)}
            accessibilityRole="button"
            accessibilityLabel="Clear cart"
            style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}>
            <Text style={styles.clearButtonText}>Clear Cart</Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  listContent: { padding: Spacing.lg },
  separator: { height: Spacing.md },
  pressed: { opacity: 0.85 },

  footer: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  totals: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  totalLabel: { color: Colors.text, fontSize: FontSize.title, fontWeight: '800' },
  totalMeta: { color: Colors.textMuted, fontSize: FontSize.caption + 1 },
  totalAmount: { color: Colors.text, fontSize: FontSize.heading, fontWeight: '900' },
  clearButton: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.danger,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.md - 2,
  },
  clearButtonText: { color: Colors.danger, fontSize: FontSize.body, fontWeight: '700' },
  confirm: {
    gap: Spacing.xs,
    backgroundColor: Colors.surfaceMuted,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  confirmTitle: { color: Colors.text, fontSize: FontSize.body, fontWeight: '800' },
  confirmBody: { color: Colors.textMuted, fontSize: FontSize.caption + 1 },
  confirmActions: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.sm },
  secondaryButton: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.brand,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.sm + 2,
  },
  secondaryButtonText: { color: Colors.brand, fontSize: FontSize.body, fontWeight: '700' },
  dangerButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.danger,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.sm + 2,
  },
  dangerButtonText: { color: Colors.textOnBrand, fontSize: FontSize.body, fontWeight: '700' },

  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xxl,
    backgroundColor: Colors.background,
  },
  emptyIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  emptyEmoji: { fontSize: 44 },
  emptyTitle: { color: Colors.text, fontSize: FontSize.heading, fontWeight: '800' },
  emptyBody: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
    lineHeight: 21,
    textAlign: 'center',
  },
  primaryButton: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.brand,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xxl,
    ...Shadow.raised,
  },
  primaryButtonText: { color: Colors.textOnBrand, fontSize: FontSize.body, fontWeight: '700' },
});
