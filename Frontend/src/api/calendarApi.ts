import { apiClient, simulateLatency, USE_DUMMY_DATA } from './client';
import { dummyEvents } from './dummyData';
import type { CalendarEvent } from '@/types';

export interface CreateCalendarEventRequest {
  summary: string;
  description?: string | null;
  location?: string | null;
  start: string;
  end: string;
}
// GET /calendar/today  (extended here to accept any date, matching
// the "future CRUD" note in the SRS Calendar Service section)
export const getEventsForDate = async (date: string): Promise<CalendarEvent[]> => {
  if (USE_DUMMY_DATA) {
    return simulateLatency(dummyEvents.filter((e) => e.date === date));
  }
  const { data } = await apiClient.get<CalendarEvent[]>('/calendar/today', { params: { date } });
  return data;
};

export const getEventsForRange = async (startDate: string, endDate: string): Promise<CalendarEvent[]> => {
  if (USE_DUMMY_DATA) {
    return simulateLatency(dummyEvents.filter((e) => e.date >= startDate && e.date <= endDate));
  }
  const { data } = await apiClient.get<CalendarEvent[]>('/calendar/range', { params: { startDate, endDate } });
  return data;
};

// POST /calendar/event
export const createEvent = async (
  event: CreateCalendarEventRequest,
): Promise<CalendarEvent> => {
  if (USE_DUMMY_DATA) {
    const created: CalendarEvent = {
      id: `local-${Date.now()}`,
      title: event.summary,
      date: event.start.slice(0, 10) as any,
      startTime: event.start.slice(11, 16),
      endTime: event.end.slice(11, 16),
      category: 'personal',
      completed: false,
      location: event.location ?? undefined,
    };

    dummyEvents.push(created);

    return simulateLatency(created);
  }

  const { data } = await apiClient.post<CalendarEvent>(
    '/calendar',
    event,
  );

  return data;
};

export const updateEventCompletion = async (
  eventId: string,
  completed: boolean,
): Promise<void> => {
  await apiClient.put(`/calendar/${eventId}/completion`, {
    completed,
  });
};
