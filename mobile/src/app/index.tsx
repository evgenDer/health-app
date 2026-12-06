import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { dateLine, greetingLine, HOME, MOOD_ORDER, type MoodKey } from '../peach/home';
import { Icon } from '../peach/icons';
import { BottomBar, ListCardView, MetricTile, PeachCard } from '../peach/parts';
import { colors, fonts } from '../theme';

// Home, Peach design (Peach design doc, in the planning docs). With no data imported yet, Peach is Curious.
// In development a row of chips previews the other moods with the design's SAMPLE values.
export default function Home({ preview = __DEV__ }: { preview?: boolean }) {
  const [mood, setMood] = useState<MoodKey>('curious');
  const content = HOME[mood];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.date}>{dateLine(new Date())}</Text>
            <Text style={styles.h1}>{greetingLine(content.greeting)}</Text>
          </View>
          <View accessibilityLabel="Profile" style={styles.avatar}>
            <Icon name="me" color={colors.primary} />
          </View>
        </View>

        <PeachCard content={content} />

        <View style={styles.tiles}>
          <MetricTile tile={content.tiles[0]} />
          <MetricTile tile={content.tiles[1]} />
        </View>

        <ListCardView list={content.list} />

        {preview && (
          <View style={styles.preview}>
            <Text style={styles.previewLabel}>
              Dev preview{content.sample ? ' · sample values from the design, not your data' : ''}
            </Text>
            <View style={styles.previewRow}>
              {MOOD_ORDER.map((m) => (
                <Pressable
                  key={m}
                  accessibilityRole="button"
                  accessibilityState={{ selected: m === mood }}
                  onPress={() => setMood(m)}
                  style={[styles.previewChip, m === mood && styles.previewChipOn]}
                >
                  <Text style={[styles.previewText, m === mood && { color: colors.onPrimary }]}>{m}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.bar}>
        <BottomBar />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  scroll: { paddingHorizontal: 18, paddingTop: 24, paddingBottom: 18, gap: 14 },
  header: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  date: { fontFamily: fonts.semibold, fontSize: 12, color: colors.muted },
  h1: { fontFamily: fonts.display, fontSize: 27, letterSpacing: -0.3, color: colors.brown },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.sand, alignItems: 'center', justifyContent: 'center' },
  tiles: { flexDirection: 'row', gap: 12 },
  bar: { paddingHorizontal: 18, paddingBottom: 8 },
  preview: { gap: 6, paddingTop: 4 },
  previewLabel: { fontFamily: fonts.semibold, fontSize: 11, color: colors.muted },
  previewRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  previewChip: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, borderWidth: 1, borderColor: colors.sand },
  previewChipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  previewText: { fontFamily: fonts.semibold, fontSize: 11, color: colors.muted },
});
