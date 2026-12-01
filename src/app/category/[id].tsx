import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { Colors, FontSize, Radius, Shadow, Spacing } from '@/constants/theme';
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
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <View style={styles.listHeader}>
                {/* Quick switch between categories without going back to Home */}
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.chipRow}>
                  {categories.map((item) => {
                    const isActive = item.id === category.id;
                    return (
                      <Pressable
                        key={item.id}
                        onPress={() => router.setParams({ id: item.id })}
                        accessibilityRole="button"
                        accessibilityState={{ selected: isActive }}
                        style={[styles.chip, isActive && styles.chipActive]}>
                        <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                          {item.name}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>

                <View style={styles.titleRow}>
                  <View style={styles.titleGroup}>
                    <Text style={styles.categoryName}>{category.name}</Text>
                    <Text style={styles.pickupLine}>
                      Ready for pickup at the Student Activity Centre
                    </Text>
                  </View>
                  <View style={styles.countBadge}>
                    <Text style={styles.countValue}>{categoryProducts.length}</Text>
                    <Text style={styles.countLabel}>
                      {categoryProducts.length === 1 ? 'item' : 'items'}
                    </Text>
                  </View>
                </View>
              </View>
            }
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <View style={styles.emptyIllustration}>
                  <Text style={styles.emptyEmoji}>📦</Text>
                </View>
                <Text style={styles.emptyTitle}>Restocking soon</Text>
                <Text style={styles.emptyBody}>
                  {category.name} is on its way to the shelves. Nothing is available in this
                  category right now — check back in a day or two.
                </Text>
                <Pressable
                  onPress={goHome}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
                  <Text style={styles.secondaryButtonText}>Browse other categories</Text>
                </Pressable>
              </View>
            }
          />
        </SafeAreaView>
      ) : (
        <View style={styles.notFound}>
          <Text style={styles.notFoundCode}>404</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundBody}>
            We couldn’t find a category with the id “{id ?? 'unknown'}”. The link may be broken
            or the category may have been removed.
          </Text>
          <Pressable
            onPress={goHome}
            accessibilityRole="button"
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <Text style={styles.primaryButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
    gap: Spacing.md,
    flexGrow: 1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48.5%',
  },
  pressed: {
    opacity: 0.85,
  },

  // List header
  listHeader: {
    marginHorizontal: -Spacing.lg,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginBottom: Spacing.xs,
  },
  chipRow: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  chip: {
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    paddingVertical: Spacing.xs + 3,
    paddingHorizontal: Spacing.md + 2,
  },
  chipActive: {
    backgroundColor: Colors.brand,
    borderColor: Colors.brand,
  },
  chipText: {
    color: Colors.text,
    fontSize: FontSize.caption + 1,
    fontWeight: '600',
  },
  chipTextActive: {
    color: Colors.textOnBrand,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    paddingTop: Spacing.xs,
  },
  titleGroup: {
    flex: 1,
    gap: Spacing.xxs,
  },
  categoryName: {
    color: Colors.text,
    fontSize: FontSize.heading,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  pickupLine: {
    color: Colors.textMuted,
    fontSize: FontSize.caption + 1,
  },
  countBadge: {
    alignItems: 'center',
    backgroundColor: Colors.accentSoft,
    borderRadius: Radius.md,
    paddingVertical: Spacing.xs + 2,
    paddingHorizontal: Spacing.md,
  },
  countValue: {
    color: Colors.brand,
    fontSize: FontSize.title,
    fontWeight: '900',
    lineHeight: 20,
  },
  countLabel: {
    color: Colors.brand,
    fontSize: FontSize.micro,
    fontWeight: '700',
  },

  // Empty state (valid category, zero products)
  emptyState: {
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: Spacing.xxxl,
    paddingHorizontal: Spacing.xxl,
    gap: Spacing.sm,
    marginTop: Spacing.sm,
    ...Shadow.card,
  },
  emptyIllustration: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  emptyEmoji: {
    fontSize: 38,
  },
  emptyTitle: {
    color: Colors.text,
    fontSize: FontSize.title,
    fontWeight: '800',
  },
  emptyBody: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
    lineHeight: 20,
    textAlign: 'center',
  },
  secondaryButton: {
    marginTop: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.brand,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.xl,
  },
  secondaryButtonText: {
    color: Colors.brand,
    fontSize: FontSize.body,
    fontWeight: '700',
  },

  // Not found (invalid id) — deliberately different from the empty state
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xxxl,
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
  },
  notFoundCode: {
    color: Colors.danger,
    fontSize: 72,
    fontWeight: '900',
    letterSpacing: -3,
    lineHeight: 80,
    opacity: 0.18,
  },
  notFoundTitle: {
    color: Colors.text,
    fontSize: FontSize.heading,
    fontWeight: '800',
  },
  notFoundBody: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
    textAlign: 'center',
    lineHeight: 21,
  },
  primaryButton: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.brand,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xxl,
    ...Shadow.raised,
  },
  primaryButtonText: {
    color: Colors.textOnBrand,
    fontSize: FontSize.body,
    fontWeight: '700',
  },
});
