import { StyleSheet, View } from 'react-native';

type SearchIconProps = {
  color: string;
  size?: number;
};

/** A magnifying-glass icon drawn with two Views (no icon library needed). */
export default function SearchIcon({ color, size = 18 }: SearchIconProps) {
  const ring = Math.round(size * 0.72);
  const stroke = Math.max(2, Math.round(size / 9));

  return (
    <View style={{ width: size, height: size }} accessible={false}>
      <View
        style={[
          styles.ring,
          { width: ring, height: ring, borderRadius: ring / 2, borderWidth: stroke, borderColor: color },
        ]}
      />
      <View
        style={[
          styles.handle,
          {
            width: stroke,
            height: Math.round(size * 0.38),
            backgroundColor: color,
            borderRadius: stroke,
            left: ring - stroke * 0.6,
            top: ring - stroke * 1.4,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  handle: {
    position: 'absolute',
    transform: [{ rotate: '-45deg' }],
  },
});
