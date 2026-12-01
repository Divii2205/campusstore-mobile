import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // One dynamic screen for every category: look the category up by its route id.
  const category = categories.find((item) => item.id === id);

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
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
          <Image source={{ uri: category.image }} style={styles.banner} resizeMode="cover" />

          <View style={styles.headingBlock}>
            <Text style={styles.categoryLabel}>Category</Text>
            <Text style={styles.categoryName}>{category.name}</Text>
          </View>

          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderTitle}>Products coming next</Text>
            <Text style={styles.placeholderBody}>
              The {category.name} shelf is being stocked. Items for this category will appear
              here soon.
            </Text>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.notFound}>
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
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  banner: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: Radius.lg,
    backgroundColor: Colors.highlighterSoft,
  },
  headingBlock: {
    gap: Spacing.xs,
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
    fontSize: FontSize.heading,
    fontWeight: '800',
  },
  placeholderCard: {
    backgroundColor: Colors.highlighterSoft,
    borderRadius: Radius.lg,
    borderLeftWidth: 4,
    borderLeftColor: Colors.highlighter,
    padding: Spacing.lg,
    gap: Spacing.xs,
  },
  placeholderTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodyLarge,
    fontWeight: '700',
  },
  placeholderBody: {
    color: Colors.text,
    fontSize: FontSize.body,
    lineHeight: 20,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
    gap: Spacing.md,
    backgroundColor: Colors.paper,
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
