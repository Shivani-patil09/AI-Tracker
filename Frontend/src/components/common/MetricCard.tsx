import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Card from './Card';
import { colors, fonts, space, type } from '@/theme';

interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  accent?: string;
  trend?: string;
}

export default function MetricCard({ label, value, unit, accent = colors.glow, trend }: MetricCardProps) {
  return (
    <Card style={styles.card}>
      <View style={[styles.dot, { backgroundColor: accent }]} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={styles.value}>{value}</Text>
        {unit ? <Text style={styles.unit}>{unit}</Text> : null}
      </View>
      {trend ? <Text style={[styles.trend, { color: accent }]}>{trend}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 148 },
  dot: { width: 7, height: 7, borderRadius: 4, marginBottom: space.sm },
  label: { ...type.caption, color: colors.textSecondary, marginBottom: space.xs },
  valueRow: { flexDirection: 'row', alignItems: 'flex-end' },
  value: { fontFamily: fonts.mono, fontSize: 22, color: colors.textPrimary },
  unit: { ...type.caption, color: colors.textTertiary, marginLeft: 4, marginBottom: 2 },
  trend: { ...type.caption, marginTop: space.xs },
});
