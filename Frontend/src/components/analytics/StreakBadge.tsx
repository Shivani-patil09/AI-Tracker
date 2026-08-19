import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Card from '../common/Card';
import { colors, fonts, space, type } from '@/theme';

export default function StreakBadge({ current, longest }: { current: number; longest: number }) {
  return (
    <Card style={styles.card}>
      <View style={styles.col}>
        <Text style={styles.value}>{current}</Text>
        <Text style={styles.label}>Current streak</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.col}>
        <Text style={[styles.value, { color: colors.teal }]}>{longest}</Text>
        <Text style={styles.label}>Longest streak</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center' },
  col: { flex: 1, alignItems: 'center' },
  value: { fontFamily: fonts.mono, fontSize: 26, color: colors.glow },
  label: { ...type.caption, color: colors.textSecondary, marginTop: 4 },
  divider: { width: 1, height: 36, backgroundColor: colors.border },
});
