import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
};

/** Consistent title + optional subtitle used above every Home section. */
export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.xxs,
  },
  title: {
    color: Colors.text,
    fontSize: FontSize.title,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  subtitle: {
    color: Colors.textMuted,
    fontSize: FontSize.caption + 1,
    lineHeight: 18,
  },
});
