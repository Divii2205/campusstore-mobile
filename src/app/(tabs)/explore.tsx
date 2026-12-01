import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, Colors, FontSize, Radius, Shadow, Spacing } from '@/constants/theme';

const TIMINGS = [
  { id: 'weekdays', day: 'Monday – Saturday', hours: '8:00 AM – 10:00 PM' },
  { id: 'sunday', day: 'Sunday', hours: '10:00 AM – 6:00 PM' },
];

const PICKUP_POINTS = [
  { id: 'sac', name: 'Student Activity Centre', detail: 'Ground floor, main counter', walk: '2 min' },
  { id: 'library', name: 'Central Library', detail: 'Entrance kiosk', walk: '5 min' },
  { id: 'hostel-c', name: 'Hostel Block C', detail: 'Common room', walk: '7 min' },
];

const STEPS = [
  { id: '1', title: 'Browse', body: 'Search or pick a category from Home.' },
  { id: '2', title: 'Choose', body: 'Check pack sizes and prices on each item.' },
  { id: '3', title: 'Pick up', body: 'Collect from the nearest pickup point.' },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>EXPLORE</Text>
          <Text style={styles.title}>Your campus store</Text>
          <Text style={styles.subtitle}>
            Study gear, snacks and hostel-room basics — a short walk from wherever you are.
          </Text>
        </View>

        {/* Store status + timings */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Store timings</Text>
            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Open now</Text>
            </View>
          </View>
          {TIMINGS.map((item, index) => (
            <View key={item.id} style={[styles.row, index > 0 && styles.rowDivider]}>
              <Text style={styles.rowLabel}>{item.day}</Text>
              <Text style={styles.rowValue}>{item.hours}</Text>
            </View>
          ))}
        </View>

        {/* Pickup points */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Pickup points</Text>
          {PICKUP_POINTS.map((point, index) => (
            <View key={point.id} style={[styles.pointRow, index > 0 && styles.rowDivider]}>
              <View style={styles.pointMarker}>
                <Text style={styles.pointMarkerText}>{index + 1}</Text>
              </View>
              <View style={styles.pointText}>
                <Text style={styles.pointName}>{point.name}</Text>
                <Text style={styles.pointDetail}>{point.detail}</Text>
              </View>
              <Text style={styles.walkTime}>{point.walk}</Text>
            </View>
          ))}
        </View>

        {/* How it works */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>How it works</Text>
          <View style={styles.stepsRow}>
            {STEPS.map((step) => (
              <View key={step.id} style={styles.step}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{step.id}</Text>
                </View>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepBody}>{step.body}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Browsing only, for now</Text>
          <Text style={styles.noteBody}>
            Online ordering and checkout are not part of this version. Everything you see is
            available at the store counter.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: BottomTabInset + Spacing.xxl,
    gap: Spacing.lg,
  },
  header: {
    gap: Spacing.xs,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  eyebrow: {
    color: Colors.textMuted,
    fontSize: FontSize.micro,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  title: {
    color: Colors.text,
    fontSize: FontSize.display,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  subtitle: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
    lineHeight: 21,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    gap: Spacing.md,
    ...Shadow.card,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    color: Colors.text,
    fontSize: FontSize.bodyLarge,
    fontWeight: '800',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
    backgroundColor: Colors.successSoft,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.success,
  },
  statusText: {
    color: Colors.success,
    fontSize: FontSize.caption,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: Spacing.xs,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    paddingTop: Spacing.md,
  },
  rowLabel: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
  },
  rowValue: {
    color: Colors.text,
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  pointMarker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointMarkerText: {
    color: Colors.brand,
    fontSize: FontSize.body,
    fontWeight: '900',
  },
  pointText: {
    flex: 1,
    gap: Spacing.xxs,
  },
  pointName: {
    color: Colors.text,
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  pointDetail: {
    color: Colors.textMuted,
    fontSize: FontSize.caption,
  },
  walkTime: {
    color: Colors.brand,
    fontSize: FontSize.caption,
    fontWeight: '700',
    backgroundColor: Colors.surfaceMuted,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm + 2,
    overflow: 'hidden',
  },
  stepsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  step: {
    flex: 1,
    gap: Spacing.xs,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xxs,
  },
  stepNumberText: {
    color: Colors.accent,
    fontSize: FontSize.caption,
    fontWeight: '900',
  },
  stepTitle: {
    color: Colors.text,
    fontSize: FontSize.body,
    fontWeight: '800',
  },
  stepBody: {
    color: Colors.textMuted,
    fontSize: FontSize.caption,
    lineHeight: 17,
  },
  noteCard: {
    backgroundColor: Colors.accentSoft,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.xs,
  },
  noteTitle: {
    color: Colors.brand,
    fontSize: FontSize.body,
    fontWeight: '800',
  },
  noteBody: {
    color: Colors.text,
    fontSize: FontSize.caption + 1,
    lineHeight: 19,
  },
});
