import { toISODate } from '@/utils/date';
import type { AnalyticsSummary, CalendarEvent, ChatMessage, DailyLog } from '@/types';
import { addDays, subDays } from 'date-fns';

const today = new Date();
const iso = (offset: number) => toISODate(addDays(today, offset));

export const dummyEvents: CalendarEvent[] = [
  { id: 'e1', title: 'Morning run', date: iso(0), startTime: '06:30', endTime: '07:15', category: 'health', completed: true },
  { id: 'e2', title: 'Standup', date: iso(0), startTime: '09:30', endTime: '09:45', category: 'work', completed: true },
  { id: 'e3', title: 'Design review — Analytics screen', date: iso(0), startTime: '11:00', endTime: '12:00', category: 'work', completed: true },
  { id: 'e4', title: 'Lunch with Priya', date: iso(0), startTime: '13:00', endTime: '14:00', category: 'social', completed: true, location: 'Cafe Rewind' },
  { id: 'e5', title: 'Deep work — Orchestrator service', date: iso(0), startTime: '15:00', endTime: '17:00', category: 'focus', completed: false },
  { id: 'e6', title: 'Read 20 pages', date: iso(0), startTime: '21:00', endTime: '21:30', category: 'personal', completed: false },
  { id: 'e7', title: 'Night Review', date: iso(0), startTime: '23:30', endTime: '23:45', category: 'review', completed: false },

  { id: 'e8', title: 'Grocery run', date: iso(1), startTime: '10:00', endTime: '10:45', category: 'personal', completed: false },
  { id: 'e9', title: 'Sprint planning', date: iso(1), startTime: '11:30', endTime: '12:30', category: 'work', completed: false },
  { id: 'e10', title: 'Yoga', date: iso(1), startTime: '18:30', endTime: '19:15', category: 'health', completed: false },
  { id: 'e11', title: 'Night Review', date: iso(1), startTime: '23:30', endTime: '23:45', category: 'review', completed: false },

  { id: 'e12', title: 'Dentist appointment', date: iso(-1), startTime: '09:00', endTime: '09:45', category: 'health', completed: true },
  { id: 'e13', title: 'Team retro', date: iso(-1), startTime: '16:00', endTime: '16:45', category: 'work', completed: true },
  { id: 'e14', title: 'Night Review', date: iso(-1), startTime: '23:30', endTime: '23:45', category: 'review', completed: true },
];

export const dummyDailyLogs: Record<string, DailyLog> = {
  [iso(0)]: {
    date: iso(0),
    waterMl: 1450,
    waterGoalMl: 2500,
    sleepHours: 6.5,
    sleepGoalHours: 8,
    mood: 'good',
    nightReviewTime: '23:30',
    nightReviewCompleted: false,
  },
  [iso(-1)]: {
    date: iso(-1),
    waterMl: 2400,
    waterGoalMl: 2500,
    sleepHours: 7.2,
    sleepGoalHours: 8,
    mood: 'great',
    journal: 'Shipped the calendar sync draft, felt good about the pace today.',
    nightReviewTime: '23:30',
    nightReviewCompleted: true,
  },
};

const seededSeries = (days: number, base: number, jitter: number) =>
  Array.from({ length: days }, (_, i) => {
    const d = subDays(today, days - 1 - i);
    const wave = Math.sin(i / 2.3) * jitter;
    return { date: toISODate(d), value: Math.max(0, base + wave) };
  });

const sleepSeries = seededSeries(14, 7.1, 1.1).map((p) => ({ date: p.date, hours: Number(p.value.toFixed(1)) }));
const waterSeries = seededSeries(14, 2050, 550).map((p) => ({ date: p.date, ml: Math.round(p.value) }));
const taskCompletionSeries = seededSeries(14, 0.74, 0.2).map((p) => ({
  date: p.date,
  completed: Math.round(Math.min(1, p.value) * 8),
  total: 8,
}));
const moodCycle: DailyLog['mood'][] = ['good', 'great', 'okay', 'good', 'good', 'low', 'great'];
const moodTrend = Array.from({ length: 14 }, (_, i) => ({
  date: toISODate(subDays(today, 13 - i)),
  mood: (moodCycle[i % moodCycle.length] ?? 'okay') as NonNullable<DailyLog['mood']>,
}));

export const dummyAnalytics: Record<AnalyticsSummary['range'], AnalyticsSummary> = {
  daily: {
    range: 'daily',
    avgSleepHours: 6.5,
    avgWaterMl: 1450,
    calendarCompletionPct: 57,
    moodTrend: moodTrend.slice(-1),
    streak: { current: 6, longest: 19 },
    sleepSeries: sleepSeries.slice(-1),
    waterSeries: waterSeries.slice(-1),
    taskCompletionSeries: taskCompletionSeries.slice(-1),
    insights: [
      'Water intake is 58% of goal with 4 hours left before Night Review.',
      'Two focus blocks completed back-to-back — your longest deep-work streak this week.',
    ],
  },
  weekly: {
    range: 'weekly',
    avgSleepHours: 7.0,
    avgWaterMl: 2180,
    calendarCompletionPct: 78,
    moodTrend: moodTrend.slice(-7),
    streak: { current: 6, longest: 19 },
    sleepSeries: sleepSeries.slice(-7),
    waterSeries: waterSeries.slice(-7),
    taskCompletionSeries: taskCompletionSeries.slice(-7),
    insights: [
      'Sleep is trending up — averaging 42 minutes more than last week.',
      'Wednesdays are your lowest-completion day, usually due to back-to-back meetings.',
      'Mood tracks closely with sleep this week — the two dipped on the same days.',
    ],
  },
  monthly: {
    range: 'monthly',
    avgSleepHours: 6.9,
    avgWaterMl: 2020,
    calendarCompletionPct: 71,
    moodTrend,
    streak: { current: 6, longest: 19 },
    sleepSeries,
    waterSeries,
    taskCompletionSeries,
    insights: [
      'Your longest streak this month was 19 consecutive Night Reviews.',
      'Average water intake is 81% of goal — closest gap of the last three months.',
      'Task completion improves by ~15% on days with a logged morning workout.',
    ],
  },
};

export const dummyChat: ChatMessage[] = [
  {
    id: 'c1',
    role: 'assistant',
    kind: 'summary',
    text:
      "Here's how today looked: you completed 4 of 7 planned events, including your morning run and the design review. Deep work on the Orchestrator service and reading are still open, and Night Review is coming up.",
    timestamp: new Date().toISOString(),
  },
  {
    id: 'c2',
    role: 'assistant',
    kind: 'question',
    text: "I don't have your water intake yet — how many glasses did you get to today?",
    timestamp: new Date().toISOString(),
  },
];
