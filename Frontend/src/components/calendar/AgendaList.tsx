import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import EventCard from './EventCard';
import { colors, space, type } from '@/theme';
import type { CalendarEvent } from '@/types';

export default function AgendaList({ events, emptyLabel = 'Nothing scheduled' }: { events: CalendarEvent[]; emptyLabel?: string }) {
  if (events.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>{emptyLabel}</Text>
        <Text style={styles.emptySub}>Tap the + button to plan something.</Text>
      </View>
    );
  }
  const sorted = [...events].sort((a, b) => a.startTime.localeCompare(b.startTime));
  return (
    <View>
      {sorted.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { alignItems: 'center', paddingVertical: space.xxxl, gap: 4 },
  emptyText: { ...type.bodyMedium, color: colors.textSecondary },
  emptySub: { ...type.caption, color: colors.textTertiary },
});
