import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radius } from '../theme';
import { useAreas } from './AreasContext';
import { AREAS } from './content';

/** The area chips. Used by onboarding (Areas) and the Me screen, both editing the same saved list. */
export function AreaChips() {
  const { selected, toggleArea } = useAreas();
  return (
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
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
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
});
