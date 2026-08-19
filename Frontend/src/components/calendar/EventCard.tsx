import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, space, type } from '@/theme';
import type { CalendarEvent } from '@/types';

const categoryColor: Record<CalendarEvent['category'], string> = {
  work: colors.teal,
  health: colors.success,
  personal: colors.violet,
  social: colors.glow,
  focus: colors.teal,
  review: colors.glow,
};

const categoryLabel: Record<CalendarEvent['category'], string> = {
  work: 'Work',
  health: 'Health',
  personal: 'Personal',
  social: 'Social',
  focus: 'Focus',
  review: 'Review',
};

export default function EventCard({ event }: { event: CalendarEvent }) {
  const accent = categoryColor[event.category];
  return (
    <View style={styles.card}>
      <View style={[styles.bar, { backgroundColor: accent }]} />
      <View style={{ flex: 1 }}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, event.completed && styles.titleDone]} numberOfLines={1}>
            {event.title}
          </Text>
          <View style={[styles.badge, { backgroundColor: `${accent}22` }]}>
            <Text style={[styles.badgeText, { color: accent }]}>{categoryLabel[event.category]}</Text>
          </View>
        </View>
        <Text style={styles.time}>
          {event.startTime} – {event.endTime}
          {event.location ? `  ·  ${event.location}` : ''}
        </Text>
      </View>
      <View style={[styles.status, event.completed ? styles.statusDone : styles.statusPending]} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: space.md,
    marginBottom: space.md,
    alignItems: 'stretch',
    gap: space.md,
  },
  bar: { width: 4, borderRadius: 2 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm },
  title: { ...type.bodyMedium, color: colors.textPrimary, flexShrink: 1 },
  titleDone: { textDecorationLine: 'line-through', color: colors.textSecondary },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.pill },
  badgeText: { ...type.caption, fontSize: 11 },
  time: { fontFamily: fonts.mono, fontSize: 12, color: colors.textTertiary, marginTop: 5 },
  status: { width: 9, height: 9, borderRadius: 5, alignSelf: 'center' },
  statusDone: { backgroundColor: colors.success },
  statusPending: { backgroundColor: colors.surfaceHigh, borderWidth: 1, borderColor: colors.border },
});
