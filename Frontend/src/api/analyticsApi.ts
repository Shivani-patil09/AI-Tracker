import { apiClient, simulateLatency, USE_DUMMY_DATA } from './client';
import { dummyAnalytics } from './dummyData';
import type { AnalyticsSummary } from '@/types';

// POST /analytics/update — Analytics Service recomputes and returns
// the latest summary for the requested range.
export const getAnalytics = async (range: AnalyticsSummary['range']): Promise<AnalyticsSummary> => {
  if (USE_DUMMY_DATA) {
    return simulateLatency(dummyAnalytics[range], 450);
  }
  const { data } = await apiClient.post<AnalyticsSummary>('/analytics/update', { range });
  return data;
};
