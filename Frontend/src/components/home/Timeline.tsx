import React from 'react';
import { View } from 'react-native';
import TimelineItem from './TimelineItem';
import type { CalendarEvent } from '@/types';

interface TimelineProps {
  events: CalendarEvent[];
  onToggleComplete: (
    eventId: string,
    completed: boolean,
  ) => void;
}

export default function Timeline({ events, onToggleComplete }: TimelineProps) {
  const sorted = [...events].sort((a, b) => a.startTime.localeCompare(b.startTime));
  return (
    <View>
      {sorted.map((event, i) => (
        <TimelineItem key={event.id} event={event} isLast={i === sorted.length - 1} onToggleComplete={onToggleComplete}/>
      ))}
    </View>
  );
}
