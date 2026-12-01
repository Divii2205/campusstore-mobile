import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import ProductCard from '@/components/ProductCard';
import SearchIcon from '@/components/SearchIcon';
import SectionHeader from '@/components/SectionHeader';
import {
  BottomTabInset,
  Colors,
  FontSize,
  Radius,
  Shadow,
  Spacing,
  TileTints,
} from '@/constants/theme';
import { categories, type Category } from '@/data/categories';
import { products, type Product } from '@/data/products';
import { promotions } from '@/data/promotions';

/** Products highlighted in the "Campus bestsellers" strip. */
const BESTSELLER_IDS = ['p-101', 'p-202', 'p-401', 'p-302', 'p-501', 'p-102'];
const bestsellers = products.filter((product) => BESTSELLER_IDS.includes(product.id));

const HIGHLIGHTS = [
  { id: 'pickup', title: '10 min', caption: 'Pickup between classes' },
  { id: 'prices', title: 'Student', caption: 'Prices that fit a budget' },
  { id: 'points', title: '3 points', caption: 'Pickup spots on campus' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  // Each promo card leaves a small "peek" of the next one so users know they can swipe.
  const promoWidth = Math.min(width, 520) - Spacing.lg * 2 - Spacing.xxxl;

  const openCategory = (categoryId: string) => {
    router.push({ pathname: '/category/[id]', params: { id: categoryId } });
  };

  // Navigate to the single dynamic category screen with the tapped category's id.
  const handleCategoryPress = (category: Category) => {
    openCategory(category.id);
  };

  const handleAdd = (product: Product) => {
    Alert.alert('Coming soon', `${product.name} — the cart is coming soon!`);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        stickyHeaderIndices={[1]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* 0 — Header: brand, tagline, campus location */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.logoMark}>
              <Text style={styles.logoText}>CS</Text>
            </View>
            <View style={styles.brandTextGroup}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
            <View style={styles.openPill}>
              <View style={styles.openDot} />
              <Text style={styles.openText}>Open</Text>
            </View>
          </View>

          <View style={styles.locationCard}>
            <View style={styles.locationPin}>
              <View style={styles.locationPinInner} />
            </View>
            <View style={styles.locationTextGroup}>
              <Text style={styles.locationLabel}>Pickup at</Text>
              <Text style={styles.locationText} numberOfLines={1}>
                North Campus · Hostel Block C
              </Text>
            </View>
            <View style={styles.etaChip}>
              <Text style={styles.etaValue}>10</Text>
              <Text style={styles.etaUnit}>min</Text>
            </View>
          </View>
        </View>

        {/* 1 — Search (sticky): controlled input with conditional clear + preview */}
        <View style={styles.searchBlock}>
          <View style={styles.searchBar}>
            <SearchIcon color={Colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search notebooks, snacks, bottles…"
              placeholderTextColor={Colors.textSubtle}
              returnKeyType="search"
              accessibilityLabel="Search campus essentials"
            />
            {searchQuery.length > 0 && (
              <Pressable
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                hitSlop={8}
                style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}>
                <Text style={styles.clearText}>✕</Text>
              </Pressable>
            )}
          </View>
          {trimmedQuery.length > 0 && (
            <Text style={styles.searchPreview} numberOfLines={1}>
              Searching for: <Text style={styles.searchPreviewQuery}>“{trimmedQuery}”</Text>
            </Text>
          )}
        </View>

        {/* 2 — Body */}
        <View style={styles.body}>
          {/* Promotions carousel */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={promoWidth + Spacing.md}
            decelerationRate="fast"
            contentContainerStyle={styles.promoRow}>
            {promotions.map((promo) => (
              <Pressable
                key={promo.id}
                onPress={() => openCategory(promo.categoryId)}
                accessibilityRole="button"
                accessibilityLabel={promo.cta}
                style={({ pressed }) => [
                  styles.promoCard,
                  { width: promoWidth, backgroundColor: promo.background },
                  pressed && styles.pressed,
                ]}>
                <View style={styles.promoTextGroup}>
                  <Text style={styles.promoEyebrow}>{promo.eyebrow}</Text>
                  <Text style={styles.promoTitle} numberOfLines={3}>
                    {promo.title}
                  </Text>
                  <View style={styles.promoCta}>
                    <Text style={styles.promoCtaText}>{promo.cta} →</Text>
                  </View>
                </View>
                <Image source={{ uri: promo.image }} style={styles.promoImage} resizeMode="cover" />
              </Pressable>
            ))}
          </ScrollView>

          {/* Shop by Category */}
          <View style={styles.section}>
            <SectionHeader
              title="Shop by Category"
              subtitle="From lecture-ready stationery to late-night hostel snacks — everything a student needs between classes."
            />
            <View style={styles.categoryGrid}>
              {categories.map((category, index) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onPress={handleCategoryPress}
                  tint={TileTints[index % TileTints.length]}
                />
              ))}
            </View>
          </View>

          {/* Campus bestsellers */}
          <View style={styles.section}>
            <SectionHeader title="Campus bestsellers" subtitle="What students are picking up this week" />
          </View>
          <FlatList
            horizontal
            data={bestsellers}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.bestsellerItem}>
                <ProductCard product={item} onAdd={handleAdd} />
              </View>
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.bestsellerRow}
          />

          {/* Why CampusStore */}
          <View style={styles.section}>
            <View style={styles.highlightCard}>
              {HIGHLIGHTS.map((item, index) => (
                <View
                  key={item.id}
                  style={[styles.highlightItem, index > 0 && styles.highlightDivider]}>
                  <Text style={styles.highlightTitle}>{item.title}</Text>
                  <Text style={styles.highlightCaption}>{item.caption}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerBrand}>CampusStore</Text>
            <Text style={styles.footerText}>Made for students of North Campus</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.brand,
  },
  scroll: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: BottomTabInset + Spacing.xxl,
  },
  pressed: {
    opacity: 0.85,
  },

  // Header
  header: {
    backgroundColor: Colors.brand,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    gap: Spacing.lg,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  logoMark: {
    width: 42,
    height: 42,
    borderRadius: Radius.md,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: Colors.brand,
    fontSize: FontSize.bodyLarge,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  brandTextGroup: {
    flex: 1,
  },
  appName: {
    color: Colors.textOnBrand,
    fontSize: FontSize.heading,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  tagline: {
    color: Colors.brandMuted,
    fontSize: FontSize.caption + 1,
    marginTop: 1,
  },
  openPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: Radius.pill,
    paddingVertical: Spacing.xs + 1,
    paddingHorizontal: Spacing.md,
  },
  openDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#4ADE80',
  },
  openText: {
    color: Colors.textOnBrand,
    fontSize: FontSize.caption,
    fontWeight: '700',
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.brandSoft,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  locationPin: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 197, 49, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationPinInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 3,
    borderColor: Colors.accent,
  },
  locationTextGroup: {
    flex: 1,
  },
  locationLabel: {
    color: Colors.brandMuted,
    fontSize: FontSize.micro,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  locationText: {
    color: Colors.textOnBrand,
    fontSize: FontSize.body,
    fontWeight: '700',
    marginTop: 1,
  },
  etaChip: {
    alignItems: 'center',
    backgroundColor: Colors.accent,
    borderRadius: Radius.md,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  etaValue: {
    color: Colors.brand,
    fontSize: FontSize.bodyLarge,
    fontWeight: '900',
    lineHeight: 18,
  },
  etaUnit: {
    color: Colors.brand,
    fontSize: FontSize.micro,
    fontWeight: '700',
  },

  // Search
  searchBlock: {
    backgroundColor: Colors.brand,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.lg,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
    gap: Spacing.sm,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    height: 48,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: FontSize.body + 1,
    color: Colors.text,
    outlineWidth: 0, // no browser focus ring on web; the bar itself is the focus target
  },
  clearButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    color: Colors.textMuted,
    fontSize: FontSize.caption,
    fontWeight: '800',
  },
  searchPreview: {
    color: Colors.brandMuted,
    fontSize: FontSize.caption + 1,
    paddingHorizontal: Spacing.xs,
  },
  searchPreviewQuery: {
    color: Colors.accent,
    fontWeight: '700',
  },

  // Body
  body: {
    paddingTop: Spacing.xl,
    gap: Spacing.xl,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.lg,
  },

  // Promotions
  promoRow: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  promoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    gap: Spacing.md,
    minHeight: 148,
    overflow: 'hidden',
  },
  promoTextGroup: {
    flex: 1,
    gap: Spacing.xs + 2,
  },
  promoEyebrow: {
    color: Colors.accent,
    fontSize: FontSize.micro,
    fontWeight: '800',
    letterSpacing: 1,
  },
  promoTitle: {
    color: Colors.textOnBrand,
    fontSize: FontSize.bodyLarge,
    fontWeight: '800',
    lineHeight: 21,
  },
  promoCta: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.surface,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.xs + 1,
    paddingHorizontal: Spacing.md,
    marginTop: Spacing.xs,
  },
  promoCtaText: {
    color: Colors.brand,
    fontSize: FontSize.caption,
    fontWeight: '800',
  },
  promoImage: {
    width: 92,
    height: 92,
    borderRadius: Radius.lg,
  },

  // Categories
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.lg,
  },

  // Bestsellers
  bestsellerRow: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    paddingBottom: Spacing.xs,
  },
  bestsellerItem: {
    width: 156,
  },

  // Highlights
  highlightCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: Spacing.lg,
    ...Shadow.card,
  },
  highlightItem: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    gap: Spacing.xxs,
  },
  highlightDivider: {
    borderLeftWidth: 1,
    borderLeftColor: Colors.divider,
  },
  highlightTitle: {
    color: Colors.brand,
    fontSize: FontSize.bodyLarge,
    fontWeight: '900',
  },
  highlightCaption: {
    color: Colors.textMuted,
    fontSize: FontSize.micro,
    textAlign: 'center',
    lineHeight: 15,
  },

  // Footer
  footer: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    gap: Spacing.xxs,
  },
  footerBrand: {
    color: Colors.textSubtle,
    fontSize: FontSize.title,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  footerText: {
    color: Colors.textSubtle,
    fontSize: FontSize.caption,
  },
});
