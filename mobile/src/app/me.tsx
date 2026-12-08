import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SourceCard } from '../components/SourceCard';
import { AreaChips } from '../onboarding/AreaChips';
import { statusLabel, useAreas } from '../onboarding/AreasContext';
import { SOURCES } from '../onboarding/content';
import { BottomBar } from '../peach/parts';
import { colors, fonts } from '../theme';

// F35 · Me: one place to see my data sources and change what I want help with.
export default function Me() {
  const { status } = useAreas();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.h1}>Me</Text>
        <Text style={styles.sub}>Your data and what you want help with</Text>

        <Text style={styles.h2}>My data</Text>
        <View style={styles.list}>
          {SOURCES.map((s) => (
            <SourceCard
              key={s.key}
              icon={s.icon}
              title={s.title}
              sub={s.sub}
              badge={s.status}
              onPress={() => router.push(s.href)}
            />
          ))}
        </View>

        <Text style={styles.h2}>What I want help with</Text>
        <Text style={[styles.status, status === 'offline' && styles.statusOff]}>{statusLabel(status)}</Text>
        <AreaChips />
      </ScrollView>

      <View style={styles.bar}>
        <BottomBar active="me" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  scroll: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  h1: { color: colors.brown, fontFamily: fonts.extrabold, fontSize: 32 },
  sub: { color: colors.muted, fontFamily: fonts.regular, fontSize: 16, marginTop: 2 },
  h2: { color: colors.brown, fontFamily: fonts.bold, fontSize: 20, marginTop: 24, marginBottom: 10 },
  list: { gap: 12 },
  status: { color: colors.muted, fontFamily: fonts.medium, fontSize: 13, marginTop: -6, marginBottom: 10 },
  statusOff: { color: colors.primary },
  bar: { paddingHorizontal: 18, paddingBottom: 8 },
});
