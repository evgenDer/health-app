import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PageDots, PrimaryButton, TextButton } from '../components/ui';
import { colors, fonts } from '../theme';

// Welcome. The design's "78 your score" ring is left out on purpose: the product has no score.
const TILES = [
  { icon: '🌙', title: 'Sleep', sub: 'from your watch' },
  { icon: '💊', title: 'Vitamins', sub: 'logged, never prescribed' },
  { icon: '🏃', title: 'Training', sub: 'load over weeks' },
  { icon: '☕', title: 'Coffee', sub: 'and how you sleep after' },
];

export default function Welcome() {
  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <SafeAreaView edges={['top']}>
            <View style={styles.topRow}>
              <View style={styles.brand}>
                <View style={styles.logo}>
                  <Text style={styles.logoText}>b</Text>
                </View>
                <Text style={styles.brandText}>baseline</Text>
              </View>
              <TextButton label="Skip" onPress={() => router.push('/health-data')} />
            </View>
          </SafeAreaView>
          <View style={styles.grid}>
            {TILES.map((t) => (
              <View key={t.title} style={styles.tile}>
                <Text style={styles.tileTitle}>
                  {t.icon} {t.title}
                </Text>
                <Text style={styles.tileSub}>{t.sub}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.body}>
          <PageDots active={0} />
          <Text style={styles.h1}>Small steps.{'\n'}Feel better every day.</Text>
          <Text style={styles.sub}>One calm place for sleep, food, training, cycle and test results.</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Get started  →" onPress={() => router.push('/areas')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  scroll: { flexGrow: 1 },
  hero: {
    backgroundColor: colors.sage,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logo: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.brown,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: { color: colors.white, fontFamily: fonts.extrabold, fontSize: 17 },
  brandText: { color: colors.brown, fontFamily: fonts.extrabold, fontSize: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 24 },
  tile: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 12,
    shadowColor: colors.brown,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  tileTitle: { color: colors.brown, fontFamily: fonts.bold, fontSize: 15 },
  tileSub: { color: colors.muted, fontFamily: fonts.regular, fontSize: 13, marginTop: 2 },
  body: { paddingHorizontal: 24, paddingTop: 28, gap: 14 },
  h1: { color: colors.brown, fontFamily: fonts.extrabold, fontSize: 34, lineHeight: 40 },
  sub: { color: colors.muted, fontFamily: fonts.regular, fontSize: 17, lineHeight: 24 },
  footer: { paddingHorizontal: 24, paddingBottom: 16, paddingTop: 8 },
});
