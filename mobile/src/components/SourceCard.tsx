import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radius } from '../theme';
import { Card } from './ui';

type Props = { icon: string; title: string; sub: string; badge: string; onPress?: () => void };

/** One data source: icon, name, one line about it, and a status badge. With onPress it opens the source. */
export function SourceCard({ icon, title, sub, badge, onPress }: Props) {
  const card = (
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
      {onPress && <Text style={styles.chevron}>›</Text>}
    </Card>
  );
  if (!onPress) return card;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} onPress={onPress}>
      {card}
    </Pressable>
  );
}

const styles = StyleSheet.create({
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
  chevron: { color: colors.muted, fontFamily: fonts.bold, fontSize: 22 },
});
