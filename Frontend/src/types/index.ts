// Shared domain types — mirror the FastAPI response shapes described
// in the SRS (calendar, life-data, analytics, notify) so swapping the
// dummy data source for real endpoints later requires no shape changes.

export type ISODate = string; // 'YYYY-MM-DD'
export type ISODateTime = string;

export interface CalendarEvent {
  id: string;
  title: string;
  date: ISODate;
  startTime: string; // 'HH:mm'
  endTime: string; // 'HH:mm'
  category: 'work' | 'health' | 'personal' | 'social' | 'focus' | 'review';
  completed: boolean;
  location?: string;
}

export type MoodValue = 'great' | 'good' | 'okay' | 'low' | 'rough';

export interface DailyLog {
  date: ISODate;
  waterMl: number;
  waterGoalMl: number;
  sleepHours: number;
  sleepGoalHours: number;
  mood: MoodValue | null;
  journal?: string;
  nightReviewTime: string; // 'HH:mm'
  nightReviewCompleted: boolean;
}

export interface StreakInfo {
  current: number;
  longest: number;
}

export interface AnalyticsSummary {
  range: 'daily' | 'weekly' | 'monthly';
  avgSleepHours: number;
  avgWaterMl: number;
  calendarCompletionPct: number;
  moodTrend: { date: ISODate; mood: MoodValue }[];
  streak: StreakInfo;
  sleepSeries: { date: ISODate; hours: number }[];
  waterSeries: { date: ISODate; ml: number }[];
  taskCompletionSeries: { date: ISODate; completed: number; total: number }[];
  insights: string[];
}

export type ChatRole = 'assistant' | 'user';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
  timestamp: ISODateTime;
  kind?: 'summary' | 'question' | 'answer' | 'text';
}

export type VoiceStatus = 'idle' | 'listening' | 'thinking' | 'speaking';
