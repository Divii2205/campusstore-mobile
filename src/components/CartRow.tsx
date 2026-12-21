import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Radius, Shadow, Spacing } from '@/constants/theme';
import type { CartItem } from '@/types/cart';

type CartRowProps = {
  item: CartItem;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onRemove: (productId: string) => void;
};

/**
 * One row of the cart. It only draws what it is given and calls back.
 * The basket rules live in the provider, not here.
 */
export default function CartRow({ item, onIncrease, onDecrease, onRemove }: CartRowProps) {
  const { product, count } = item;
  const [imageFailed, setImageFailed] = useState(false);
  const lineTotal = product.price * count;

  return (
    <View style={styles.row} testID={`cart-row-${product.id}`}>
      {imageFailed ? (
        <View style={[styles.image, styles.imageFallback]}>
          <Text style={styles.fallbackText}>{product.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
          onError={() => setImageFailed(true)}
        />
      )}

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        {/* Pack size from the catalogue. It is not the number selected. */}
        <Text style={styles.pack} numberOfLines={1}>
          {product.quantity}
        </Text>
        <Text style={styles.unit}>₹{product.price} each</Text>

        <View style={styles.controls}>
          <View style={styles.stepper}>
            <Pressable
              onPress={() => onDecrease(product.id)}
              accessibilityRole="button"
              accessibilityLabel={`Remove one ${product.name}`}
              hitSlop={8}
              style={styles.stepButton}>
              <Text style={styles.stepText}>−</Text>
            </Pressable>
            <Text
              style={styles.stepCount}
              testID={`cart-count-${product.id}`}
              accessibilityLabel={`${count} selected`}>
              {count}
            </Text>
            <Pressable
              onPress={() => onIncrease(product.id)}
              accessibilityRole="button"
              accessibilityLabel={`Add one more ${product.name}`}
              hitSlop={8}
              style={styles.stepButton}>
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
          <Text style={styles.lineTotal} testID={`cart-line-${product.id}`}>
            ₹{lineTotal.toFixed(2)}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={() => onRemove(product.id)}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${product.name} from cart`}
        hitSlop={8}
        style={({ pressed }) => [styles.removeButton, pressed && styles.pressed]}>
        <Text style={styles.removeText}>Remove</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    ...Shadow.card,
  },
  image: {
    width: 76,
    height: 76,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceMuted,
  },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.accentSoft,
  },
  fallbackText: { color: Colors.brand, fontSize: FontSize.title, fontWeight: '800' },
  details: { flex: 1, gap: 2 },
  name: { color: Colors.text, fontSize: FontSize.body, fontWeight: '700', paddingRight: 56 },
  pack: { color: Colors.textMuted, fontSize: FontSize.caption },
  unit: { color: Colors.textMuted, fontSize: FontSize.caption },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
    gap: Spacing.sm,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.success,
    backgroundColor: Colors.successSoft,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  stepButton: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  stepText: { color: Colors.success, fontSize: FontSize.title, fontWeight: '800', lineHeight: 22 },
  stepCount: {
    minWidth: 26,
    textAlign: 'center',
    color: Colors.success,
    fontSize: FontSize.body,
    fontWeight: '800',
  },
  lineTotal: { color: Colors.text, fontSize: FontSize.bodyLarge, fontWeight: '800' },
  // A real tap area (at least 32 px tall), not just the text.
  removeButton: {
    position: 'absolute',
    top: Spacing.xs,
    right: Spacing.xs,
    minHeight: 32,
    justifyContent: 'center',
    paddingHorizontal: Spacing.sm,
  },
  pressed: { opacity: 0.6 },
  removeText: { color: Colors.danger, fontSize: FontSize.caption, fontWeight: '700' },
});
