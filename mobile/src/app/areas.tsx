import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PageDots, PrimaryButton, TextButton } from '../components/ui';
import { useAreas } from '../onboarding/AreasContext';
import { AREAS, continueLabel } from '../onboarding/content';
import { colors, fonts, radius } from '../theme';

export default function Areas() {
  const { selected, toggleArea } = useAreas();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topRow}>
        <TextButton label="‹ Back" onPress={() => router.back()} />
        <PageDots active={1} />
        <TextButton label="Skip" onPress={() => router.push('/health-data')} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.h1}>What would you like help with?</Text>
        <Text style={styles.sub}>Pick a few. You can change this any time.</Text>

        <View style={styles.chips}>
          {AREAS.map((a) => {
            const on = selected.includes(a.key);
            return (
              <Pressable
                key={a.key}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: on }}
                accessibilityLabel={a.label}
                onPress={() => toggleArea(a.key)}
                style={[styles.chip, on && { backgroundColor: a.tint, borderColor: colors.brown }]}
              >
                <View style={[styles.chipIcon, { backgroundColor: on ? colors.white : a.tint }]}>
                  <Text style={styles.chipEmoji}>{a.icon}</Text>
                </View>
                <Text style={styles.chipText}>{a.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          label={`${continueLabel(selected.length)}  →`}
          onPress={() => router.push('/health-data')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  body: { paddingHorizontal: 24, paddingTop: 32, gap: 12 },
  h1: { color: colors.brown, fontFamily: fonts.extrabold, fontSize: 32, lineHeight: 38 },
  sub: { color: colors.muted, fontFamily: fonts.regular, fontSize: 16 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 16 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: 'transparent',
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 16,
  },
  chipIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  chipEmoji: { fontSize: 15 },
  chipText: { color: colors.brown, fontFamily: fonts.bold, fontSize: 16 },
  footer: { paddingHorizontal: 24, paddingBottom: 16, paddingTop: 8 },
});
