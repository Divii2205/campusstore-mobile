import { StyleSheet, View } from 'react-native';

type AccountIconProps = {
  color: string;
  size?: number;
};

/** A simple person icon (head and shoulders) drawn with Views. No icon library needed. */
export default function AccountIcon({ color, size = 20 }: AccountIconProps) {
  const head = Math.round(size * 0.42);
  return (
    <View style={[styles.box, { width: size, height: size }]} accessible={false}>
      <View style={{ width: head, height: head, borderRadius: head / 2, backgroundColor: color }} />
      <View
        style={{
          marginTop: Math.round(size * 0.08),
          width: Math.round(size * 0.74),
          height: Math.round(size * 0.36),
          borderTopLeftRadius: size,
          borderTopRightRadius: size,
          backgroundColor: color,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center' },
});
