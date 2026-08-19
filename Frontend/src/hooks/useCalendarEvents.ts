import { useCallback, useEffect, useState } from 'react';
import { getEventsForRange , updateEventCompletion } from '@/api/calendarApi';
import { toISODate } from '@/utils/date';
import type { CalendarEvent } from '@/types';

export function useCalendarEvents(startDate: Date, endDate: Date) {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);

  const startIso = toISODate(startDate);
  const endIso = toISODate(endDate);

  const fetchEvents = useCallback(async () => {
    setLoading(true);

    try {
      const data = await getEventsForRange(
        startIso,
        endIso,
      );

      setEvents(data);
    } catch (error) {
      console.error(
        'Failed to fetch calendar events:',
        error,
      );
    } finally {
      setLoading(false);
    }
  }, [startIso, endIso]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const eventsByDate = events.reduce<Record<string, CalendarEvent[]>>((acc, e) => {
    (acc[e.date] ||= []).push(e);
    return acc;
  }, {});

  const toggleEventCompletion = async (
    eventId: string,
    completed: boolean,
  ) => {

    // Optimistic UI update
    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId
          ? { ...event, completed }
          : event
      )
    );

    try {
      await updateEventCompletion(eventId, completed);
    } catch (err) {

      // Roll back if request failed
      setEvents((prev) =>
        prev.map((event) =>
          event.id === eventId
            ? { ...event, completed: !completed }
            : event
        )
      );
    }
  };

  return {
  events,
  eventsByDate,
  loading,
  toggleEventCompletion,
  refresh: fetchEvents,
  };
}
