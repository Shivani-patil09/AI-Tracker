import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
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

interface TimelineItemProps {
  event: CalendarEvent;
  isLast?: boolean;
  onToggleComplete: (
    eventId: string,
    completed: boolean,
  ) => void;
}

export default function TimelineItem({ event, isLast, onToggleComplete }: TimelineItemProps) {
  const accent = categoryColor[event.category];
  return (
    <View style={styles.row}>
      <View style={styles.railCol}>
        <Text style={styles.time}>{event.startTime}</Text>
        <View style={styles.dotWrap}>
          <View style={[styles.dot, { borderColor: accent, backgroundColor: event.completed ? accent : colors.bg }]} />
          {!isLast && <View style={styles.line} />}
        </View>
      </View>
      <View style={[styles.card, event.completed && styles.cardDone]}>
        <View style={styles.titleRow}>
          <Pressable
            onPress={() =>
              onToggleComplete(
                event.id,
                !event.completed,
              )
            }
            style={[
              styles.checkbox,
              event.completed && styles.checkboxCompleted,
            ]}
          >
            {event.completed && (
              <Text style={styles.checkmark}>✓</Text>
            )}
          </Pressable>

          <Text style={[styles.title, event.completed && styles.titleDone]}>
            {event.title}
          </Text>
        </View>
        <Text style={styles.meta}>
          {event.startTime}–{event.endTime}
          {event.location ? `  ·  ${event.location}` : ''}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  railCol: { width: 62, alignItems: 'center' },
  time: { fontFamily: fonts.mono, fontSize: 11.5, color: colors.textTertiary, marginBottom: space.xs },
  dotWrap: { alignItems: 'center', flex: 1 },
  dot: { width: 12, height: 12, borderRadius: 6, borderWidth: 2 },
  line: { width: 1.5, flex: 1, backgroundColor: colors.border, marginTop: 4 },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: space.md,
    marginBottom: space.md,
    marginLeft: space.sm,
  },
  cardDone: { opacity: 0.55 },
  title: { ...type.bodyMedium, color: colors.textPrimary },
  titleDone: { textDecorationLine: 'line-through', color: colors.textSecondary },
  meta: { ...type.caption, color: colors.textTertiary, marginTop: 3 },
  titleRow: {
  flexDirection: "row",
  alignItems: "center",
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    justifyContent: "center",
    alignItems: "center",
    marginRight: space.sm,
  },

  checkboxCompleted: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },

  checkmark: {
    color: "white",
    fontWeight: "700",
    fontSize: 13,
  }
});
