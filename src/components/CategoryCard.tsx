import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Radius, Spacing, TileTints } from '@/constants/theme';
import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
  /** Background colour of the tile. Defaults to the first brand tint. */
  tint?: string;
};

export default function CategoryCard({ category, onPress, tint = TileTints[0] }: CategoryCardProps) {
  // If the remote image fails (e.g. no network), show the category initial instead.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name} category`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={[styles.tile, { backgroundColor: tint }]}>
        {imageFailed ? (
          <Text style={styles.fallbackText}>{category.name.charAt(0)}</Text>
        ) : (
          <Image
            source={{ uri: category.image }}
            style={styles.image}
            resizeMode="cover"
            accessibilityIgnoresInvertColors
            onError={() => setImageFailed(true)}
          />
        )}
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '31%',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  cardPressed: {
    opacity: 0.7,
  },
  tile: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: Radius.lg,
    padding: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: Radius.md,
  },
  fallbackText: {
    color: Colors.brand,
    fontSize: FontSize.display,
    fontWeight: '800',
  },
  name: {
    color: Colors.text,
    fontSize: FontSize.caption,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 16,
  },
});
