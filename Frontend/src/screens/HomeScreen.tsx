import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GreetingHeader from '@/components/home/GreetingHeader';
import NightReviewChip from '@/components/home/NightReviewChip';
import Timeline from '@/components/home/Timeline';
import ProgressRing from '@/components/common/ProgressRing';
import MetricCard from '@/components/common/MetricCard';
import Card from '@/components/common/Card';
import { colors, space, type } from '@/theme';
import { useDailyLog } from '@/hooks/useDailyLog';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';

export default function HomeScreen() {
  const today = new Date();
  const { log } = useDailyLog(today);
  const { events, toggleEventCompletion } = useCalendarEvents(today, today);

  const completedCount = events.filter((e) => e.completed).length;
  const totalCount = events.length;
  const completionPct = totalCount > 0 ? completedCount / totalCount : 0;
  const waterPct = log ? log.waterMl / log.waterGoalMl : 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <GreetingHeader />

        <Card style={styles.overviewCard} elevated>
          <View style={styles.overviewRow}>
            <ProgressRing
              progress={completionPct}
              label={`${completedCount}/${totalCount}`}
              sublabel="tasks"
              color={colors.teal}
            />
            <View style={styles.overviewStats}>
              <OverviewStat label="Water" value={log ? `${(log.waterMl / 1000).toFixed(1)} L` : '—'} accent={colors.teal} />
              <OverviewStat label="Sleep" value={log ? `${log.sleepHours}h` : '—'} accent={colors.violet} />
              <OverviewStat label="Mood" value={log?.mood ? capitalize(log.mood) : 'Not logged'} accent={colors.glow} />
            </View>
          </View>
        </Card>

        <View style={{ marginTop: space.lg, marginBottom: space.lg }}>
          <NightReviewChip time={log?.nightReviewTime ?? '23:30'} completed={log?.nightReviewCompleted ?? false} />
        </View>

        <Text style={styles.sectionTitle}>Today's schedule</Text>
        <View style={styles.timelineWrap}>
          <Timeline events={events} onToggleComplete={toggleEventCompletion} />
        </View>

        <Text style={styles.sectionTitle}>Snapshot</Text>
        <View style={styles.metricsGrid}>
          <MetricCard label="Completion" value={`${Math.round(completionPct * 100)}`} unit="%" accent={colors.teal} />
          <MetricCard label="Current streak" value="6" unit="days" accent={colors.glow} />
          <MetricCard label="Avg sleep" value="7.0" unit="hrs" accent={colors.violet} trend="+0.4 vs last wk" />
          <MetricCard
            label="Water goal"
            value={`${Math.round(waterPct * 100)}`}
            unit="%"
            accent={colors.teal}
            trend={log ? `${log.waterMl} / ${log.waterGoalMl} ml` : undefined}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function OverviewStat({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <View style={styles.statRow}>
      <View style={[styles.statDot, { backgroundColor: accent }]} />
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.lg, paddingBottom: space.xxxl * 2 },
  overviewCard: {},
  overviewRow: { flexDirection: 'row', alignItems: 'center', gap: space.xl },
  overviewStats: { flex: 1, gap: space.sm + 2 },
  statRow: { flexDirection: 'row', alignItems: 'center' },
  statDot: { width: 7, height: 7, borderRadius: 4, marginRight: space.sm },
  statLabel: { ...type.caption, color: colors.textSecondary, flex: 1 },
  statValue: { ...type.captionMedium, color: colors.textPrimary },
  sectionTitle: { ...type.h3, color: colors.textPrimary, marginTop: space.xl, marginBottom: space.md },
  timelineWrap: { marginTop: space.xs },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md },
});
