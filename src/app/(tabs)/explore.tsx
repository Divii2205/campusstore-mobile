import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, Colors, FontSize, Radius, Spacing } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.subtitle}>
          Your on-campus shop for study gear, snacks and hostel-room basics.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Store timings</Text>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Mon – Sat</Text>
            <Text style={styles.rowValue}>8:00 AM – 10:00 PM</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Sunday</Text>
            <Text style={styles.rowValue}>10:00 AM – 6:00 PM</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Pickup points</Text>
          <Text style={styles.cardBody}>Student Activity Centre · Ground floor</Text>
          <Text style={styles.cardBody}>Central Library · Entrance kiosk</Text>
          <Text style={styles.cardBody}>Hostel Block C · Common room</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>How browsing works</Text>
          <Text style={styles.cardBody}>
            Start on Home, search or pick a category, and browse what is in stock. Ordering
            and checkout are not part of this version of the app.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.paper,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: BottomTabInset + Spacing.xl,
    gap: Spacing.lg,
  },
  title: {
    color: Colors.ink,
    fontSize: FontSize.heading,
    fontWeight: '800',
  },
  subtitle: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
    lineHeight: 20,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  cardTitle: {
    color: Colors.ink,
    fontSize: FontSize.bodyLarge,
    fontWeight: '700',
  },
  cardBody: {
    color: Colors.text,
    fontSize: FontSize.body,
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rowLabel: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
  },
  rowValue: {
    color: Colors.text,
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});
