import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { colors, fonts, radius } from '../theme';

/** Back, or Home when the screen was opened first (deep link, web reload). */
export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
}: {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.primary,
        pressed && { backgroundColor: colors.brownDark },
        disabled && { opacity: 0.45 },
      ]}
    >
      <Text style={styles.primaryText}>{label}</Text>
    </Pressable>
  );
}

export function TextButton({
  label,
  onPress,
  color = colors.muted,
}: {
  label: string;
  onPress: () => void;
  color?: string;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={12}>
      <Text style={[styles.textButton, { color }]}>{label}</Text>
    </Pressable>
  );
}

export function PageDots({ active, count = 3 }: { active: number; count?: number }) {
  return (
    <View style={styles.dots}>
      {Array.from({ length: count }, (_, i) => (
        <View key={i} style={[styles.dot, i === active && styles.dotOn]} />
      ))}
    </View>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  primary: {
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryText: { color: colors.onPrimary, fontFamily: fonts.display, fontSize: 17 },
  textButton: { color: colors.muted, fontFamily: fonts.semibold, fontSize: 15 },
  dots: { flexDirection: 'row', gap: 5 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#e0d6cf' },
  dotOn: { width: 24, backgroundColor: colors.primary },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.card,
    padding: 16,
  },
});
