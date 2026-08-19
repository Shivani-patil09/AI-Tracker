import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SegmentedControl from '@/components/common/SegmentedControl';
import MetricCard from '@/components/common/MetricCard';
import Card from '@/components/common/Card';
import LineChart from '@/components/analytics/LineChart';
import BarChart from '@/components/analytics/BarChart';
import InsightCard from '@/components/analytics/InsightCard';
import StreakBadge from '@/components/analytics/StreakBadge';
import { colors, space, type } from '@/theme';
import { useAnalytics } from '@/hooks/useAnalytics';
import type { AnalyticsSummary, MoodValue } from '@/types';

const CHART_WIDTH = Dimensions.get('window').width - space.lg * 2 - space.lg * 2;

const moodScore: Record<MoodValue, number> = { rough: 1, low: 2, okay: 3, good: 4, great: 5 };

export default function AnalyticsScreen() {
  const [range, setRange] = useState<AnalyticsSummary['range']>('weekly');
  const { data } = useAnalytics(range);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Analytics</Text>
        <Text style={styles.subtitle}>Trends in your habits and progress</Text>

        <View style={styles.segmentWrap}>
          <SegmentedControl
            value={range}
            onChange={setRange}
            options={[
              { label: 'Daily', value: 'daily' },
              { label: 'Weekly', value: 'weekly' },
              { label: 'Monthly', value: 'monthly' },
            ]}
          />
        </View>

        {data && (
          <>
            <View style={styles.metricsGrid}>
              <MetricCard label="Avg sleep" value={data.avgSleepHours.toFixed(1)} unit="hrs" accent={colors.violet} />
              <MetricCard label="Avg water" value={(data.avgWaterMl / 1000).toFixed(1)} unit="L" accent={colors.teal} />
              <MetricCard label="Completion" value={`${data.calendarCompletionPct}`} unit="%" accent={colors.glow} />
              <MetricCard
                label="Mood trend"
                value={moodLabel(data.moodTrend[data.moodTrend.length - 1]?.mood)}
                accent={colors.glow}
              />
            </View>

            <StreakBadge current={data.streak.current} longest={data.streak.longest} />

            <Section title="Sleep pattern">
              <Card>
                <LineChart
                  data={data.sleepSeries.map((s) => s.hours)}
                  width={CHART_WIDTH}
                  color={colors.chartLineSleep}
                />
                <View style={styles.chartLegend}>
                  <LegendDot color={colors.chartLineSleep} label={`${data.avgSleepHours.toFixed(1)}h avg`} />
                </View>
              </Card>
            </Section>

            <Section title="Water consumption">
              <Card>
                <LineChart
                  data={data.waterSeries.map((s) => s.ml)}
                  width={CHART_WIDTH}
                  color={colors.chartLineWater}
                />
                <View style={styles.chartLegend}>
                  <LegendDot color={colors.chartLineWater} label={`${(data.avgWaterMl / 1000).toFixed(1)}L avg`} />
                </View>
              </Card>
            </Section>

            <Section title="Task completion">
              <Card>
                <BarChart
                  data={data.taskCompletionSeries.map((t) => ({ value: t.completed, max: t.total }))}
                  width={CHART_WIDTH}
                />
                <View style={styles.chartLegend}>
                  <LegendDot color={colors.chartBarTask} label={`${data.calendarCompletionPct}% completed`} />
                </View>
              </Card>
            </Section>

            <Section title="Mood over time">
              <Card>
                <LineChart
                  data={data.moodTrend.map((m) => moodScore[m.mood])}
                  width={CHART_WIDTH}
                  color={colors.chartLineMood}
                  fillGradient
                />
                <View style={styles.chartLegend}>
                  <LegendDot color={colors.chartLineMood} label={moodLabel(data.moodTrend[data.moodTrend.length - 1]?.mood)} />
                </View>
              </Card>
            </Section>

            <Section title="Insights">
              {data.insights.map((insight, i) => (
                <InsightCard key={i} insight={insight} index={i} />
              ))}
            </Section>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendRow}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const moodLabel = (m?: MoodValue) => (m ? m.charAt(0).toUpperCase() + m.slice(1) : '—');

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.lg, paddingBottom: space.xxxl * 2 },
  title: { ...type.h1, color: colors.textPrimary },
  subtitle: { ...type.body, color: colors.textSecondary, marginTop: 2, marginBottom: space.lg },
  segmentWrap: { marginBottom: space.lg },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md, marginBottom: space.lg },
  section: { marginTop: space.xl },
  sectionTitle: { ...type.h3, color: colors.textPrimary, marginBottom: space.md },
  chartLegend: { flexDirection: 'row', marginTop: space.sm },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 7, height: 7, borderRadius: 4 },
  legendText: { ...type.caption, color: colors.textSecondary },
});
