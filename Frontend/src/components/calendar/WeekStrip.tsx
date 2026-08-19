import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, space, type } from '@/theme';
import { toISODate, weekDays } from '@/utils/date';
import type { CalendarEvent } from '@/types';

interface WeekStripProps {
  anchorDate: Date;
  selectedDate: Date;
  onSelect: (date: Date) => void;
  eventsByDate: Record<string, CalendarEvent[]>;
}

export default function WeekStrip({ anchorDate, selectedDate, onSelect, eventsByDate }: WeekStripProps) {
  const days = weekDays(anchorDate);
  const selectedIso = toISODate(selectedDate);
  return (
    <View style={styles.row}>
      {days.map((day) => {
        const iso = toISODate(day);
        const isSelected = iso === selectedIso;
        const count = (eventsByDate[iso] ?? []).length;
        return (
          <Pressable key={iso} onPress={() => onSelect(day)} style={styles.dayWrap}>
            <Text style={styles.weekdayLabel}>{day.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1)}</Text>
            <View style={[styles.circle, isSelected && styles.circleSelected]}>
              <Text style={[styles.dayNum, isSelected && styles.dayNumSelected]}>{day.getDate()}</Text>
            </View>
            <View style={[styles.indicator, count > 0 && { backgroundColor: colors.teal }]} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  dayWrap: { alignItems: 'center', gap: space.xs, width: 40 },
  weekdayLabel: { fontFamily: fonts.mono, fontSize: 11, color: colors.textTertiary },
  circle: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  circleSelected: { backgroundColor: colors.glow },
  dayNum: { ...type.bodyMedium, color: colors.textPrimary },
  dayNumSelected: { color: colors.textInverse },
  indicator: { width: 4, height: 4, borderRadius: 2, backgroundColor: 'transparent' },
});
