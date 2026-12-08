import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { goBack, PageDots, PrimaryButton, TextButton } from '../components/ui';
import { AreaChips } from '../onboarding/AreaChips';
import { useAreas } from '../onboarding/AreasContext';
import { continueLabel } from '../onboarding/content';
import { colors, fonts } from '../theme';

export default function Areas() {
  const { selected } = useAreas();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topRow}>
        <TextButton label="‹ Back" onPress={goBack} />
        <PageDots active={1} />
        <TextButton label="Skip" onPress={() => router.push('/health-data')} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.h1}>What would you like help with?</Text>
        <Text style={styles.sub}>Pick a few. You can change this any time.</Text>

        <View style={styles.chipsWrap}>
          <AreaChips />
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
  chipsWrap: { marginTop: 16 },
  footer: { paddingHorizontal: 24, paddingBottom: 16, paddingTop: 8 },
});
