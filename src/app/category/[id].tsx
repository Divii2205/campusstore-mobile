import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // find: exactly one category matches the route id (or none for an invalid id).
  const category = categories.find((item) => item.id === id);
  // filter: every product linked to this category through categoryId.
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Coming soon', `${product.name} — the cart is coming soon!`);
  };

  const goHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <>
      {/* Title falls back to "Category" when the id does not match any category. */}
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
          <FlatList
            data={categoryProducts}
            keyExtractor={(item) => item.id}
            numColumns={2}
            renderItem={({ item }) => (
              <View style={styles.gridItem}>
                <ProductCard product={item} onAdd={handleAdd} />
              </View>
            )}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.listContent}
            ListHeaderComponent={
              <View style={styles.hero}>
                <Image
                  source={{ uri: category.image }}
                  style={styles.heroImage}
                  resizeMode="cover"
                />
                <View style={styles.heroText}>
                  <Text style={styles.categoryLabel}>Category</Text>
                  <Text style={styles.categoryName}>{category.name}</Text>
                  <Text style={styles.productCount}>
                    {categoryProducts.length}{' '}
                    {categoryProducts.length === 1 ? 'item' : 'items'} in stock
                  </Text>
                </View>
              </View>
            }
            ListEmptyComponent={
              <View style={styles.emptyCard}>
                <Text style={styles.emptyEmoji}>📦</Text>
                <Text style={styles.emptyTitle}>Nothing on this shelf yet</Text>
                <Text style={styles.emptyBody}>
                  {category.name} is a valid category, but it has no products right now. The
                  campus store is restocking — check back soon.
                </Text>
              </View>
            }
          />
        </SafeAreaView>
      ) : (
        <View style={styles.notFound}>
          <View style={styles.notFoundBadge}>
            <Text style={styles.notFoundBadgeText}>404</Text>
          </View>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundBody}>
            We could not find a category with the id “{id ?? 'unknown'}”. It may have been
            moved or the link is incorrect.
          </Text>
          <Pressable
            onPress={goHome}
            accessibilityRole="button"
            style={({ pressed }) => [styles.homeButton, pressed && styles.pressed]}>
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.paper,
  },
  listContent: {
    padding: Spacing.lg,
    gap: Spacing.md,
    flexGrow: 1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.xs,
  },
  heroImage: {
    width: 72,
    height: 72,
    borderRadius: Radius.md,
    backgroundColor: Colors.highlighterSoft,
  },
  heroText: {
    flex: 1,
    gap: 2,
  },
  categoryLabel: {
    color: Colors.textMuted,
    fontSize: FontSize.caption,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  categoryName: {
    color: Colors.ink,
    fontSize: FontSize.title,
    fontWeight: '800',
  },
  productCount: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
  },
  gridItem: {
    width: '48%',
  },
  emptyCard: {
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.highlighter,
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  emptyEmoji: {
    fontSize: 40,
  },
  emptyTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodyLarge,
    fontWeight: '700',
  },
  emptyBody: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
    lineHeight: 20,
    textAlign: 'center',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
    gap: Spacing.md,
    backgroundColor: Colors.paper,
  },
  notFoundBadge: {
    backgroundColor: '#FDECEA',
    borderRadius: Radius.pill,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.lg,
  },
  notFoundBadgeText: {
    color: Colors.danger,
    fontSize: FontSize.body,
    fontWeight: '800',
    letterSpacing: 1,
  },
  notFoundTitle: {
    color: Colors.ink,
    fontSize: FontSize.title,
    fontWeight: '800',
  },
  notFoundBody: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
    textAlign: 'center',
    lineHeight: 20,
  },
  homeButton: {
    marginTop: Spacing.sm,
    backgroundColor: Colors.ink,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
  homeButtonText: {
    color: Colors.textOnInk,
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});
