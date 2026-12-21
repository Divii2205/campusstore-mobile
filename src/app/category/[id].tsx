import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FloatingCartBar, { CART_BAR_SPACE } from '@/components/FloatingCartBar';
import ProductCard from '@/components/ProductCard';
import { Colors, FontSize, Radius, Shadow, Spacing } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';

import { supabase, supabaseConfigError } from '../../../utils/supabase';

/** Rows as the API returns them: ids are numbers and price is numeric. */
type CategoryRow = { id: number; name: string; image: string };
type ProductRow = {
  id: number;
  name: string;
  image: string;
  category_id: number;
  quantity: string;
  price: number | string;
};

/** An empty cell that only exists in the layout. It is never a database product. */
type SpacerRow = { id: string; spacer: true };
type GridRow = Product | SpacerRow;
const SPACER: SpacerRow = { id: '__layout-spacer__', spacer: true };

/** What one request finished with, for one route id. */
type LoadResult = {
  forId: string;
  category: Category | null;
  products: Product[];
  error: string | null;
};
const EMPTY_PRODUCTS: Product[] = [];

/** Turns a technical network error into a sentence a student can understand. */
function readableError(message: string): string {
  if (/failed to fetch|network request failed|networkerror|load failed/i.test(message)) {
    return 'We could not reach the server. Check your internet connection and try again.';
  }
  return message;
}

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { totalItems, syncProducts } = useCart();

  // The answer for one route id. It is tagged with that id, so an answer for an
  // old id is never shown under a new one. This also resets the screen on every id change.
  const [result, setResult] = useState<LoadResult | null>(null);
  // Used only for the quick-switch chips. If this fails the chips are simply hidden.
  const [allCategories, setAllCategories] = useState<Category[]>([]);

  // Only a plain number can be a real id. Anything else is "not found", with no request.
  const validId = typeof id === 'string' && /^\d+$/.test(id);
  const loading = !supabaseConfigError && validId && result?.forId !== id;
  const loadError = supabaseConfigError ?? (result?.forId === id ? result.error : null);
  const category = result?.forId === id ? result.category : null;
  const products = result?.forId === id ? result.products : EMPTY_PRODUCTS;

  // Category chips: loaded once.
  useEffect(() => {
    let active = true;
    async function loadChips() {
      if (!supabase) return;
      try {
        const { data } = await supabase
          .from('category')
          .select('id, name, image')
          .order('id')
          .retry(false);
        if (!active || !data) return;
        const rows = data as CategoryRow[];
        setAllCategories(rows.map((row) => ({ id: String(row.id), name: row.name, image: row.image })));
      } catch {
        // Chips are optional. The screen works without them.
      }
    }
    loadChips();
    return () => {
      active = false;
    };
  }, []);

  // Fetch this category and its products. Runs again whenever the route id changes.
  useEffect(() => {
    const client = supabase;
    if (!client || typeof id !== 'string' || !/^\d+$/.test(id)) return;
    const categoryId = id;
    let active = true;

    async function load() {
      try {
        // The two requests do not depend on each other, so they run together.
        const [categoryResult, productsResult] = await Promise.all([
          client!
            .from('category')
            .select('id, name, image')
            .eq('id', categoryId)
            .retry(false)
            .maybeSingle(),
          client!
            .from('products')
            .select('id, name, image, category_id, quantity, price')
            .eq('category_id', categoryId)
            .order('id')
            .retry(false),
        ]);
        if (!active) return; // a newer id replaced this one
        const failure = categoryResult.error ?? productsResult.error;
        if (failure) {
          setResult({ forId: categoryId, category: null, products: [], error: readableError(failure.message) });
          return;
        }
        const categoryRow = categoryResult.data as CategoryRow | null;
        const rows = (productsResult.data ?? []) as ProductRow[];
        const loaded: Product[] = rows.map((row) => ({
          id: String(row.id),
          name: row.name,
          image: row.image,
          category_id: String(row.category_id),
          quantity: row.quantity,
          price: Number(row.price),
        }));
        setResult({
          forId: categoryId,
          error: null,
          category: categoryRow
            ? { id: String(categoryRow.id), name: categoryRow.name, image: categoryRow.image }
            : null,
          products: loaded,
        });
        // Keep basket rows in step with the catalogue the shopper is looking at.
        syncProducts(loaded);
      } catch (err) {
        if (!active) return;
        const message = err instanceof Error ? err.message : 'Something went wrong while loading this category.';
        setResult({ forId: categoryId, category: null, products: [], error: readableError(message) });
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [id, syncProducts]);

  const goHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  // With an odd number of products, one empty cell keeps the last card the same width as the others.
  const gridData: GridRow[] = products.length % 2 === 1 ? [...products, SPACER] : products;

  const renderView = () => {
    if (loading) {
      return (
        <View style={styles.centerState} accessibilityLiveRegion="polite">
          <ActivityIndicator color={Colors.brand} size="large" />
          <Text style={styles.centerBody}>Loading products…</Text>
        </View>
      );
    }

    if (loadError) {
      return (
        <View style={styles.notFound} accessibilityRole="alert">
          <Text style={styles.errorTitle}>Couldn’t load this category</Text>
          <Text style={styles.notFoundBody}>{loadError}</Text>
          <Pressable
            onPress={goHome}
            accessibilityRole="button"
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <Text style={styles.primaryButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      );
    }

    if (!category) {
      return (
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
      );
    }

    return (
      <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
        <FlatList
          data={gridData}
          keyExtractor={(item) => item.id}
          numColumns={2}
          renderItem={({ item }) =>
            'spacer' in item ? (
              <View style={styles.gridItem} />
            ) : (
              <View style={styles.gridItem}>
                <ProductCard product={item} />
              </View>
            )
          }
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={[
            styles.listContent,
            // Keep the last product above the floating bar.
            totalItems > 0 && { paddingBottom: Spacing.xxl + CART_BAR_SPACE },
          ]}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              {/* Quick switch between categories without going back to Home */}
              {allCategories.length > 0 && (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.chipRow}>
                  {allCategories.map((item) => {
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
              )}

              <View style={styles.titleRow}>
                <View style={styles.titleGroup}>
                  <Text style={styles.categoryName}>{category.name}</Text>
                  <Text style={styles.pickupLine}>
                    Ready for pickup at the Student Activity Centre
                  </Text>
                </View>
                {/* Counts real products only, never the layout cell */}
                <View style={styles.countBadge}>
                  <Text style={styles.countValue}>{products.length}</Text>
                  <Text style={styles.countLabel}>{products.length === 1 ? 'item' : 'items'}</Text>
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
        <FloatingCartBar />
      </SafeAreaView>
    );
  };

  return (
    <>
      {/* Title falls back to "Category" until the category has loaded. */}
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {renderView()}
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
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.background,
  },
  centerBody: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
  },
  errorTitle: {
    color: Colors.text,
    fontSize: FontSize.heading,
    fontWeight: '800',
    textAlign: 'center',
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
