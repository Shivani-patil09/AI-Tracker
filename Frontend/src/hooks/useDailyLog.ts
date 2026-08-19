import { useEffect, useState } from 'react';
import { getDailyLog } from '@/api/lifeDataApi';
import { toISODate } from '@/utils/date';
import type { DailyLog } from '@/types';

export function useDailyLog(date: Date = new Date()) {
  const [log, setLog] = useState<DailyLog | null>(null);
  const [loading, setLoading] = useState(true);

  const isoDate = toISODate(date);
  useEffect(() => {
    let active = true;
    setLoading(true);
    getDailyLog(isoDate).then((data) => {
      if (active) {
        setLog(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [isoDate]);

  return { log, loading };
}
