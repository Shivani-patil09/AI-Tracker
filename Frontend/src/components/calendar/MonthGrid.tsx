import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, space, type } from '@/theme';
import { monthMatrix, toISODate } from '@/utils/date';
import type { CalendarEvent } from '@/types';

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

interface MonthGridProps {
  monthDate: Date;
  selectedDate: Date;
  onSelect: (date: Date) => void;
  eventsByDate: Record<string, CalendarEvent[]>;
}

export default function MonthGrid({ monthDate, selectedDate, onSelect, eventsByDate }: MonthGridProps) {
  const weeks = monthMatrix(monthDate);
  const selectedIso = toISODate(selectedDate);
  const currentMonth = monthDate.getMonth();

  return (
    <View>
      <View style={styles.weekRow}>
        {WEEKDAY_LABELS.map((d, i) => (
          <Text key={`${d}-${i}`} style={styles.weekdayLabel}>{d}</Text>
        ))}
      </View>
      {weeks.map((week, wi) => (
        <View key={wi} style={styles.weekRow}>
          {week.map((day) => {
            const iso = toISODate(day);
            const inMonth = day.getMonth() === currentMonth;
            const isSelected = iso === selectedIso;
            const dayEvents = eventsByDate[iso] ?? [];
            return (
              <Pressable key={iso} onPress={() => onSelect(day)} style={styles.cell}>
                <View style={[styles.cellInner, isSelected && styles.cellSelected]}>
                  <Text style={[styles.dayText, !inMonth && styles.dayTextMuted, isSelected && styles.dayTextSelected]}>
                    {day.getDate()}
                  </Text>
                  {dayEvents.length > 0 && (
                    <View style={styles.dotsRow}>
                      {dayEvents.slice(0, 3).map((e) => (
                        <View key={e.id} style={[styles.dot, { backgroundColor: e.completed ? colors.success : colors.teal }]} />
                      ))}
                    </View>
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  weekRow: { flexDirection: 'row' },
  weekdayLabel: { flex: 1, textAlign: 'center', fontFamily: fonts.mono, fontSize: 11, color: colors.textTertiary, marginBottom: space.sm },
  cell: { flex: 1, aspectRatio: 1, padding: 2 },
  cellInner: { flex: 1, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  cellSelected: { backgroundColor: colors.surfaceHigh, borderWidth: 1, borderColor: colors.glowSoft },
  dayText: { ...type.body, color: colors.textPrimary },
  dayTextMuted: { color: colors.textTertiary },
  dayTextSelected: { color: colors.glow, fontFamily: fonts.bodyMedium },
  dotsRow: { flexDirection: 'row', gap: 3, marginTop: 3 },
  dot: { width: 4, height: 4, borderRadius: 2 },
});
