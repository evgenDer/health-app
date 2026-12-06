import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card, PrimaryButton, TextButton } from '../components/ui';
import { IMPORTED_SIGNALS } from '../onboarding/content';
import { colors, fonts, radius } from '../theme';

// F1 · Health data import. Static until the Python store and parser exist and an API serves them.
export default function HealthData() {
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.banner}>
          <SafeAreaView edges={['top']}>
            <View style={styles.back}>
              <TextButton label="‹ Back" color={colors.white} onPress={() => router.back()} />
            </View>
            <Text style={styles.h1}>Your health data</Text>
            <Text style={styles.bannerSub}>Everything from your phone in one place</Text>
            <View style={styles.pill}>
              <Text style={styles.pillText}>Nothing imported yet</Text>
            </View>
          </SafeAreaView>
        </View>

        <View style={styles.body}>
          <SourceCard icon="🍎" title="Apple Health" sub="Full history from export.xml" badge="Not connected" />
          <SourceCard
            icon="🔔"
            title="Daily update"
            sub="Shortcuts sends the last 2 days each morning"
            badge="Off"
          />

          <Card>
            <Text style={styles.listTitle}>What we bring in</Text>
            {IMPORTED_SIGNALS.map((s) => (
              <View key={s} style={styles.row}>
                <Text style={styles.rowText}>{s}</Text>
                <Text style={styles.rowStatus}>waiting</Text>
              </View>
            ))}
          </Card>
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <PrimaryButton label="Import export.xml" disabled />
        <Text style={styles.note}>Turns on once the Apple Health parser exists (F1, Day 2).</Text>
      </SafeAreaView>
    </View>
  );
}

function SourceCard({ icon, title, sub, badge }: { icon: string; title: string; sub: string; badge: string }) {
  return (
    <Card style={styles.source}>
      <View style={styles.sourceIcon}>
        <Text style={{ fontSize: 22 }}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.sourceTitle}>{title}</Text>
        <Text style={styles.sourceSub}>{sub}</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{badge}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.cream },
  scroll: { paddingBottom: 24 },
  banner: {
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  back: { paddingTop: 16, paddingBottom: 12, opacity: 0.9 },
  h1: { color: colors.white, fontFamily: fonts.extrabold, fontSize: 30 },
  bannerSub: { color: colors.white, fontFamily: fonts.regular, fontSize: 16, opacity: 0.9, marginTop: 4 },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginTop: 12,
  },
  pillText: { color: colors.white, fontFamily: fonts.bold, fontSize: 13 },
  body: { padding: 16, gap: 12 },
  source: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sourceIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.sage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sourceTitle: { color: colors.brown, fontFamily: fonts.bold, fontSize: 17 },
  sourceSub: { color: colors.muted, fontFamily: fonts.regular, fontSize: 14, marginTop: 2 },
  badge: { backgroundColor: colors.line, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { color: colors.muted, fontFamily: fonts.bold, fontSize: 12 },
  listTitle: { color: colors.brown, fontFamily: fonts.bold, fontSize: 18, marginBottom: 6 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingVertical: 10,
  },
  rowText: { color: colors.brown, fontFamily: fonts.semibold, fontSize: 15 },
  rowStatus: { color: colors.muted, fontFamily: fonts.medium, fontSize: 13 },
  footer: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16, gap: 6, backgroundColor: colors.cream },
  note: { color: colors.muted, fontFamily: fonts.regular, fontSize: 13, textAlign: 'center' },
});
