import { apiClient, simulateLatency, USE_DUMMY_DATA } from './client';
import { dummyDailyLogs } from './dummyData';
import { toISODate } from '@/utils/date';
import type { DailyLog } from '@/types';

const fallbackLog = (date: string): DailyLog => ({
  date,
  waterMl: 0,
  waterGoalMl: 2500,
  sleepHours: 0,
  sleepGoalHours: 8,
  mood: null,
  nightReviewTime: '23:30',
  nightReviewCompleted: false,
});

// GET /life-data/today
export const getDailyLog = async (date: string = toISODate(new Date())): Promise<DailyLog> => {
  if (USE_DUMMY_DATA) {
    return simulateLatency(dummyDailyLogs[date] ?? fallbackLog(date));
  }
  const { data } = await apiClient.get<DailyLog>('/life-data/today', { params: { date } });
  return data;
};

// PUT /life-data/water
export const updateWater = async (date: string, waterMl: number): Promise<DailyLog> => {
  if (USE_DUMMY_DATA) {
    const log = { ...(dummyDailyLogs[date] ?? fallbackLog(date)), waterMl };
    dummyDailyLogs[date] = log;
    return simulateLatency(log);
  }
  const { data } = await apiClient.put<DailyLog>('/life-data/water', { date, waterMl });
  return data;
};

// PUT /life-data/sleep
export const updateSleep = async (date: string, sleepHours: number): Promise<DailyLog> => {
  if (USE_DUMMY_DATA) {
    const log = { ...(dummyDailyLogs[date] ?? fallbackLog(date)), sleepHours };
    dummyDailyLogs[date] = log;
    return simulateLatency(log);
  }
  const { data } = await apiClient.put<DailyLog>('/life-data/sleep', { date, sleepHours });
  return data;
};

// PUT /life-data/mood
export const updateMood = async (date: string, mood: DailyLog['mood']): Promise<DailyLog> => {
  if (USE_DUMMY_DATA) {
    const log = { ...(dummyDailyLogs[date] ?? fallbackLog(date)), mood };
    dummyDailyLogs[date] = log;
    return simulateLatency(log);
  }
  const { data } = await apiClient.put<DailyLog>('/life-data/mood', { date, mood });
  return data;
};
