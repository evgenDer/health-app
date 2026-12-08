// Building blocks of the Peach Home screen: Peach card, metric tiles, list card, bottom bar.
import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts, moodColors, radius } from '../theme';
import {
  insightLines,
  MOOD_LABEL,
  trackPosition,
  type Action,
  type HomeContent,
  type ListCard,
  type MoodKey,
  type Row,
  type Tile,
} from './home';
import { Icon, type IconName } from './icons';

// One pose per mood from the Peach design doc. Transparent PNGs, so the card colour shows through.
// The other poses of the 15-mood proposal are added once it's approved.
export const POSES: Record<MoodKey, number> = {
  happy: require('../../assets/peach-moods/poses/peach-happy.png'),
  calm: require('../../assets/peach-moods/poses/peach-calm.png'),
  sleepy: require('../../assets/peach-moods/poses/peach-sleepy.png'),
  worried: require('../../assets/peach-moods/poses/peach-worried.png'),
  curious: require('../../assets/peach-moods/poses/peach-curious.png'),
};
const POSE = 170; // square art, shown at 170×170

function go(action?: Action['href']) {
  if (action) router.push(action);
}

export function PeachCard({ content }: { content: HomeContent }) {
  return (
    <View style={[styles.peach, { backgroundColor: moodColors[content.mood] }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Why Peach feels this way"
        accessibilityState={{ disabled: true }}
        disabled
        style={[styles.pose, { width: POSE, height: POSE }]}
      >
        <Image
          testID={`peach-pose-${content.mood}`}
          source={POSES[content.mood]}
          style={{ width: POSE, height: POSE }}
          resizeMode="contain"
        />
      </Pressable>
      <View style={styles.chipLabel}>
        <Text style={styles.chipLabelText}>{MOOD_LABEL[content.mood]}</Text>
      </View>
      <Text style={styles.headline}>{content.headline}</Text>
      <Text style={styles.support}>{content.support}</Text>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          onPress={() => go(content.action.href)}
          style={({ pressed }) => [styles.primary, pressed && { backgroundColor: colors.brownDark }]}
        >
          <Text style={styles.primaryText}>{content.action.label}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Chat with Peach" accessibilityState={{ disabled: true }} disabled style={styles.round}>
          <Icon name="chat" color={colors.brown} />
        </Pressable>
      </View>
    </View>
  );
}

export function MetricTile({ tile }: { tile: Tile }) {
  if (tile.kind === 'sleep') {
    const last = tile.bars.length - 1;
    return (
      <View style={[styles.tile, { backgroundColor: colors.plum }]}>
        <Text style={[styles.tileTitle, { color: colors.plumText }]}>Sleep</Text>
        <Text style={[styles.big, { color: colors.plumOn }]}>{tile.value}</Text>
        <View style={styles.bars}>
          {tile.bars.length === 0
            ? Array.from({ length: 7 }, (_, i) => <View key={i} style={[styles.bar, { height: 6, backgroundColor: colors.plumBar }]} />)
            : tile.bars.map((b, i) => (
                <View key={i} style={[styles.bar, { height: b, backgroundColor: i === last ? colors.pink : colors.plumBar }]} />
              ))}
        </View>
        <Text style={[styles.tileNote, { color: colors.plumText }]}>{tile.note}</Text>
      </View>
    );
  }
  if (tile.kind === 'restingHr') {
    const last = tile.bars.length - 1;
    return (
      <View style={styles.tile}>
        <View style={styles.tileHead}>
          <Icon name="heart" size={14} color={colors.roseText} />
          <Text style={styles.tileTitle}>Resting HR</Text>
        </View>
        <Value value={tile.value} unit={tile.unit} />
        <View style={styles.bars}>
          {tile.bars.map((b, i) => (
            <View key={i} style={[styles.bar, { height: b * 0.6 + 8, backgroundColor: i === last ? colors.rose : colors.track }]} />
          ))}
        </View>
        <Text style={[styles.tileNote, { color: colors.roseText }]}>{tile.note}</Text>
      </View>
    );
  }
  if (tile.kind === 'hrv') {
    return (
      <View style={styles.tile}>
        <Text style={styles.tileTitle}>Heart · HRV</Text>
        <Value value={tile.value} unit={tile.unit} />
        <View style={styles.track}>
          {tile.usual && <View style={styles.usual} />}
          {tile.usual && tile.current !== undefined && (
            <View style={[styles.knob, { left: `${trackPosition(tile.current, tile.usual) * 100}%` }]} />
          )}
        </View>
        <Text style={styles.tileNote}>{tile.note}</Text>
      </View>
    );
  }
  return (
    <View style={styles.tile}>
      <Text style={styles.tileTitle}>{tile.title}</Text>
      <Text style={styles.tileNote}>{tile.note}</Text>
    </View>
  );
}

function Value({ value, unit }: { value: string; unit: string }) {
  return (
    <View style={styles.valueRow}>
      <Text style={styles.big}>{value}</Text>
      {unit ? <Text style={styles.unit}>{unit}</Text> : null}
    </View>
  );
}

const ROW_ICON: Record<Row['icon'], { name: IconName; color: string; bg: string }> = {
  steps: { name: 'steps', color: colors.primary, bg: colors.sandLight },
  coffee: { name: 'coffee', color: colors.primary, bg: colors.sandLight },
  moon: { name: 'moon', color: colors.lilac, bg: colors.lilacLight },
  import: { name: 'import', color: colors.primary, bg: colors.sandLight },
  calendar: { name: 'calendar', color: colors.primary, bg: colors.sandLight },
  bell: { name: 'bell', color: colors.primary, bg: colors.sandLight },
  areas: { name: 'areas', color: colors.lilac, bg: colors.lilacLight },
};

export function ListCardView({ list }: { list: ListCard }) {
  if (list.kind === 'feeling') {
    return (
      <View style={styles.list}>
        <Text style={styles.listTitle}>{list.title}</Text>
        <View style={styles.feelings}>
          {list.options.map((o) => (
            <Pressable key={o} accessibilityRole="button" accessibilityState={{ disabled: true }} disabled style={styles.chip}>
              <Text style={styles.chipText}>{o}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.rowSub}>{list.note}</Text>
      </View>
    );
  }
  return (
    <View style={styles.list}>
      <Text style={styles.listTitle}>{list.title}</Text>
      {list.rows.map((r, i) => {
        const ic = ROW_ICON[r.icon];
        return (
          <View key={r.title}>
            {i > 0 && <View style={styles.divider} />}
            <View style={styles.row}>
              <View style={[styles.well, { backgroundColor: ic.bg }]}>
                <Icon name={ic.name} color={ic.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.rowTitle}>{r.title}</Text>
                <Text style={styles.rowSub}>{r.sub}</Text>
                {r.insight && insightLines(r.insight).map((l) => (
                  <Text key={l} style={styles.rowSub}>
                    {l}
                  </Text>
                ))}
              </View>
              {r.trailing?.type === 'check' && (
                <View accessibilityLabel="Done" style={styles.check}>
                  <Icon name="check" size={14} stroke={3} color={colors.green} />
                </View>
              )}
              {r.trailing?.type === 'chip' && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ disabled: !r.trailing.href }}
                  disabled={!r.trailing.href}
                  onPress={() => go(r.trailing?.type === 'chip' ? r.trailing.href : undefined)}
                  style={styles.chip}
                >
                  <Text style={styles.chipText}>{r.trailing.label}</Text>
                </Pressable>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const TABS: { key: string; label: string; icon: IconName; href?: Action['href'] }[] = [
  { key: 'home', label: 'Home', icon: 'home', href: '/' },
  { key: 'sleep', label: 'Sleep', icon: 'moon' },
  { key: 'food', label: 'Food', icon: 'apple' },
  { key: 'me', label: 'Me', icon: 'me', href: '/me' },
];

export function BottomBar({ active = 'home' }: { active?: string }) {
  return (
    <View style={styles.nav}>
      {TABS.map((t) =>
        t.key === active ? (
          <View key={t.key} accessibilityRole="tab" accessibilityState={{ selected: true }} style={styles.tabOn}>
            <Icon name={t.icon} color={colors.onPrimary} />
            <Text style={styles.tabOnText}>{t.label}</Text>
          </View>
        ) : (
          <Pressable
            key={t.key}
            accessibilityRole="tab"
            accessibilityLabel={t.label}
            accessibilityState={{ disabled: !t.href }}
            disabled={!t.href}
            onPress={() => go(t.href)}
            style={styles.tab}
          >
            <Icon name={t.icon} size={20} color={colors.body} />
          </Pressable>
        ),
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  peach: { borderRadius: radius.peach, padding: 18, minHeight: 222, overflow: 'hidden', gap: 8 },
  pose: { position: 'absolute', right: -6, bottom: -4 },
  chipLabel: { alignSelf: 'flex-start', backgroundColor: colors.cream, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5 },
  chipLabelText: { color: '#8A3E22', fontFamily: fonts.bold, fontSize: 11 },
  headline: { fontFamily: fonts.display, fontSize: 22, lineHeight: 25, color: colors.brown, width: 175 },
  support: { fontFamily: fonts.regular, fontSize: 12.5, lineHeight: 17, color: colors.body, width: 165 },
  actions: { flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 'auto', paddingTop: 6 },
  primary: { height: 44, paddingHorizontal: 18, borderRadius: 22, backgroundColor: colors.primary, justifyContent: 'center' },
  primaryText: { color: colors.onPrimary, fontFamily: fonts.display, fontSize: 15 },
  round: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.cream, alignItems: 'center', justifyContent: 'center' },
  tile: { flex: 1, backgroundColor: colors.white, borderRadius: radius.card, padding: 14, gap: 6 },
  tileHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tileTitle: { fontFamily: fonts.bold, fontSize: 12, color: colors.muted },
  big: { fontFamily: fonts.display, fontSize: 26, color: colors.brown },
  valueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  unit: { fontFamily: fonts.semibold, fontSize: 12, color: colors.muted },
  bars: { flexDirection: 'row', gap: 4, alignItems: 'flex-end', height: 22 },
  bar: { flex: 1, borderRadius: 4 },
  tileNote: { fontFamily: fonts.semibold, fontSize: 11.5, color: colors.muted },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.track, marginVertical: 7, justifyContent: 'center' },
  usual: { position: 'absolute', left: '33.3%', width: '33.3%', height: 8, borderRadius: 4, backgroundColor: colors.greenTrack },
  knob: { position: 'absolute', width: 14, height: 14, borderRadius: 7, marginLeft: -7, backgroundColor: colors.lilac },
  list: { backgroundColor: colors.white, borderRadius: radius.card, paddingVertical: 14, paddingHorizontal: 16, gap: 10 },
  listTitle: { fontFamily: fonts.display, fontSize: 16, color: colors.brown },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  well: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontFamily: fonts.bold, fontSize: 14, color: colors.brown },
  rowSub: { fontFamily: fonts.regular, fontSize: 11.5, color: colors.muted, lineHeight: 16 },
  divider: { height: 1, backgroundColor: colors.line, marginBottom: 10 },
  check: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.greenLight, alignItems: 'center', justifyContent: 'center' },
  chip: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: colors.sand, justifyContent: 'center' },
  chipText: { fontFamily: fonts.bold, fontSize: 12, color: colors.brown },
  feelings: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  nav: {
    backgroundColor: colors.white,
    borderRadius: 30,
    height: 64,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tab: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center' },
  tabOn: { height: 46, paddingHorizontal: 16, borderRadius: 23, backgroundColor: colors.primary, flexDirection: 'row', alignItems: 'center', gap: 6 },
  tabOnText: { color: colors.onPrimary, fontFamily: fonts.bold, fontSize: 13 },
});
