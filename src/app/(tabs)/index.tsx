import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { BottomTabInset, Colors, FontSize, Radius, Spacing } from '@/constants/theme';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  const router = useRouter();

  // Navigate to the single dynamic category screen with the tapped category's id.
  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        {/* Header: brand + tagline + campus location */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoText}>CS</Text>
            </View>
            <View style={styles.brandTextGroup}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <View style={styles.locationPill}>
              <Text style={styles.locationLabel}>Delivering to</Text>
              <Text style={styles.locationText}>North Campus · Hostel Block C</Text>
            </View>
            <View style={styles.timingPill}>
              <Text style={styles.timingText}>Open till 10 PM</Text>
            </View>
          </View>
        </View>

        {/* Search area (controlled input) */}
        <View style={styles.searchCard}>
          <Text style={styles.searchLabel}>Find campus essentials</Text>
          <View style={styles.searchRow}>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search notebooks, snacks, bottles…"
              placeholderTextColor={Colors.textMuted}
              returnKeyType="search"
              accessibilityLabel="Search campus essentials"
            />
            {searchQuery.length > 0 && (
              <Pressable
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                style={({ pressed }) => [styles.clearButton, pressed && styles.clearPressed]}>
                <Text style={styles.clearText}>Clear</Text>
              </Pressable>
            )}
          </View>
          {trimmedQuery.length > 0 && (
            <Text style={styles.searchPreview}>
              Searching for: <Text style={styles.searchPreviewQuery}>{trimmedQuery}</Text>
            </Text>
          )}
        </View>

        {/* Category section: data-driven grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            From lecture-ready stationery to late-night hostel snacks, browse everything a
            student needs between classes. Pick a category to see what is in stock at the
            campus store today.
          </Text>

          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
            ))}
          </View>
        </View>

        <View style={styles.infoBanner}>
          <Text style={styles.infoTitle}>Free pickup at the Student Activity Centre</Text>
          <Text style={styles.infoBody}>
            Collect your essentials between lectures — no queues, no delivery charges.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.ink,
  },
  scroll: {
    flex: 1,
    backgroundColor: Colors.paper,
  },
  scrollContent: {
    paddingBottom: BottomTabInset + Spacing.xl,
  },
  header: {
    backgroundColor: Colors.ink,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
    gap: Spacing.lg,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.highlighter,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: Colors.ink,
    fontSize: FontSize.title,
    fontWeight: '900',
  },
  brandTextGroup: {
    flex: 1,
  },
  appName: {
    color: Colors.textOnInk,
    fontSize: FontSize.heading,
    fontWeight: '800',
  },
  tagline: {
    color: Colors.textOnInkMuted,
    fontSize: FontSize.body,
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  locationPill: {
    flex: 1,
    backgroundColor: Colors.inkSoft,
    borderRadius: Radius.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  locationLabel: {
    color: Colors.textOnInkMuted,
    fontSize: FontSize.caption,
  },
  locationText: {
    color: Colors.textOnInk,
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  timingPill: {
    backgroundColor: Colors.highlighter,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  timingText: {
    color: Colors.ink,
    fontSize: FontSize.caption,
    fontWeight: '700',
  },
  searchCard: {
    marginTop: -Spacing.xl,
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.sm,
  },
  searchLabel: {
    color: Colors.text,
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    backgroundColor: Colors.paper,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    fontSize: FontSize.bodyLarge,
    color: Colors.text,
  },
  clearButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.ink,
  },
  clearPressed: {
    opacity: 0.8,
  },
  clearText: {
    color: Colors.textOnInk,
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  searchPreview: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
  },
  searchPreviewQuery: {
    color: Colors.ink,
    fontWeight: '700',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.md,
    marginTop: Spacing.sm,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    gap: Spacing.sm,
  },
  sectionTitle: {
    color: Colors.ink,
    fontSize: FontSize.title,
    fontWeight: '800',
  },
  sectionIntro: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
    lineHeight: 21,
  },
  infoBanner: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    backgroundColor: Colors.highlighterSoft,
    borderLeftWidth: 4,
    borderLeftColor: Colors.highlighter,
    gap: Spacing.xs,
  },
  infoTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodyLarge,
    fontWeight: '700',
  },
  infoBody: {
    color: Colors.text,
    fontSize: FontSize.body,
    lineHeight: 20,
  },
});
