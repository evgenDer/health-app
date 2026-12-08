import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SourceCard } from '../components/SourceCard';
import { Card, goBack, PrimaryButton, TextButton } from '../components/ui';
import { CALENDAR_KEPT, CALENDAR_NEVER_KEPT } from '../onboarding/content';
import { colors, fonts, radius } from '../theme';

// F2 · Calendar import. Static until the ICS parser, the event store and an upload endpoint exist.
// The two lists are the privacy promise: meeting metadata in, titles and descriptions never.
export default function Calendar() {
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.banner}>
          <SafeAreaView edges={['top']}>
            <View style={styles.back}>
              <TextButton label="‹ Back" color={colors.white} onPress={goBack} />
            </View>
            <Text style={styles.h1}>Your calendar</Text>
            <Text style={styles.bannerSub}>How busy your days are, never what they are about</Text>
            <View style={styles.pill}>
              <Text style={styles.pillText}>Nothing imported yet</Text>
            </View>
          </SafeAreaView>
        </View>

        <View style={styles.body}>
          <SourceCard icon="📅" title="Calendar file (.ics)" sub="Exported from your calendar app" badge="Not imported" />
          <SourceCard icon="🔄" title="Google Calendar" sub="Read-only, updates on its own" badge="Later" />

          <ListCard title="What we keep" items={CALENDAR_KEPT} mark="✓" markColor={colors.green} />
          <ListCard title="What we never keep" items={CALENDAR_NEVER_KEPT} mark="✕" markColor={colors.muted} />
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <PrimaryButton label="Import .ics file" disabled />
        <Text style={styles.note}>Coming soon.</Text>
      </SafeAreaView>
    </View>
  );
}

function ListCard({
  title,
  items,
  mark,
  markColor,
}: {
  title: string;
  items: readonly string[];
  mark: string;
  markColor: string;
}) {
  return (
    <Card>
      <Text style={styles.listTitle}>{title}</Text>
      {items.map((item) => (
        <View key={item} style={styles.row}>
          <Text style={styles.rowText}>{item}</Text>
          <Text style={[styles.mark, { color: markColor }]}>{mark}</Text>
        </View>
      ))}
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
  listTitle: { color: colors.brown, fontFamily: fonts.bold, fontSize: 18, marginBottom: 6 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingVertical: 10,
  },
  rowText: { color: colors.brown, fontFamily: fonts.semibold, fontSize: 15 },
  mark: { fontFamily: fonts.bold, fontSize: 15 },
  footer: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16, gap: 6, backgroundColor: colors.cream },
  note: { color: colors.muted, fontFamily: fonts.regular, fontSize: 13, textAlign: 'center' },
});
