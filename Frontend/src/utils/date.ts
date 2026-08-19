import { addDays, format, isSameDay, startOfMonth, startOfWeek, endOfMonth, endOfWeek } from 'date-fns';

export const fmt = (date: Date, pattern: string) => format(date, pattern);

export const toISODate = (date: Date) => format(date, 'yyyy-MM-dd');

export const monthMatrix = (monthDate: Date): Date[][] => {
  const start = startOfWeek(startOfMonth(monthDate), { weekStartsOn: 0 });
  const end = endOfWeek(endOfMonth(monthDate), { weekStartsOn: 0 });
  const weeks: Date[][] = [];
  let cursor = start;
  let week: Date[] = [];
  while (cursor <= end) {
    week.push(cursor);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
    cursor = addDays(cursor, 1);
  }
  return weeks;
};

export const weekDays = (anchor: Date): Date[] => {
  const start = startOfWeek(anchor, { weekStartsOn: 0 });
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
};

export const isToday = (date: Date) => isSameDay(date, new Date());

export const greetingForHour = (hour: number) => {
  if (hour < 5) return 'Still up';
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  if (hour < 21) return 'Good evening';
  return 'Winding down';
};
