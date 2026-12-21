import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Radius, Shadow, Spacing } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, decrementQuantity, getProductCount } = useCart();
  // The count comes straight from the shared basket. There is no second copy in this component.
  const count = getProductCount(product.id);
  // If the remote image fails (e.g. no network), show the product initial instead.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageWrap}>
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
        <View style={styles.pickupTag}>
          <Text style={styles.pickupTagText}>10 MIN PICKUP</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity} numberOfLines={1}>
          {product.quantity}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          {count === 0 ? (
            <Pressable
              onPress={() => addToCart(product)}
              accessibilityRole="button"
              accessibilityLabel={`Add ${product.name}`}
              hitSlop={6}
              style={({ pressed }) => [styles.addButton, pressed && styles.addPressed]}>
              <Text style={styles.addText}>ADD</Text>
            </Pressable>
          ) : (
            <View style={styles.stepper}>
              <Pressable
                onPress={() => decrementQuantity(product.id)}
                accessibilityRole="button"
                accessibilityLabel={`Remove one ${product.name}`}
                hitSlop={6}
                style={({ pressed }) => [styles.stepButton, pressed && styles.addPressed]}>
                <Text style={styles.stepText}>−</Text>
              </Pressable>
              <Text
                style={styles.stepCount}
                testID={`product-count-${product.id}`}
                accessibilityLabel={`${count} in basket`}
                accessibilityLiveRegion="polite">
                {count}
              </Text>
              <Pressable
                onPress={() => addToCart(product)}
                accessibilityRole="button"
                accessibilityLabel={`Add one more ${product.name}`}
                hitSlop={6}
                style={({ pressed }) => [styles.stepButton, pressed && styles.addPressed]}>
                <Text style={styles.stepText}>+</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.sm,
    ...Shadow.card,
  },
  imageWrap: {
    borderRadius: Radius.md,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceMuted,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
  },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.accentSoft,
  },
  fallbackText: {
    color: Colors.brand,
    fontSize: FontSize.display,
    fontWeight: '800',
  },
  pickupTag: {
    position: 'absolute',
    left: Spacing.xs,
    bottom: Spacing.xs,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderRadius: Radius.xs,
    paddingHorizontal: Spacing.xs + 2,
    paddingVertical: Spacing.xxs,
  },
  pickupTagText: {
    color: Colors.brand,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  body: {
    flex: 1,
    paddingHorizontal: Spacing.xs,
    paddingTop: Spacing.sm,
    gap: Spacing.xxs,
  },
  name: {
    color: Colors.text,
    fontSize: FontSize.body - 1,
    fontWeight: '600',
    lineHeight: 18,
    minHeight: 36, // always reserve two lines so cards in a row line up
  },
  quantity: {
    color: Colors.textMuted,
    fontSize: FontSize.caption,
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap', // on a very narrow card the selector drops under the price
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: Spacing.xs,
    rowGap: Spacing.xs,
    marginTop: 'auto',
    paddingTop: Spacing.sm,
  },
  price: {
    color: Colors.text,
    fontSize: FontSize.body,
    fontWeight: '800',
  },
  addButton: {
    minWidth: 64,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.success,
    backgroundColor: Colors.successSoft,
    borderRadius: Radius.sm,
    paddingVertical: 6,
    paddingHorizontal: Spacing.md,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
    borderWidth: 1,
    borderColor: Colors.success,
    backgroundColor: Colors.successSoft,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  stepButton: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    color: Colors.success,
    fontSize: FontSize.title,
    fontWeight: '800',
    lineHeight: 22,
  },
  stepCount: {
    minWidth: 24,
    textAlign: 'center',
    color: Colors.success,
    fontSize: FontSize.body,
    fontWeight: '800',
  },
  addPressed: {
    backgroundColor: '#D3EDD8',
  },
  addText: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});
