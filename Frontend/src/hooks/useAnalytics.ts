import { useEffect, useState } from 'react';
import { getAnalytics } from '@/api/analyticsApi';
import type { AnalyticsSummary } from '@/types';

export function useAnalytics(range: AnalyticsSummary['range']) {
  const [data, setData] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getAnalytics(range).then((result) => {
      if (active) {
        setData(result);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [range]);

  return { data, loading };
}
