import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { addMonths, addWeeks, addDays, endOfMonth, startOfMonth, endOfWeek, startOfWeek } from 'date-fns';
import MonthGrid from '@/components/calendar/MonthGrid';
import WeekStrip from '@/components/calendar/WeekStrip';
import AgendaList from '@/components/calendar/AgendaList';
import FAB from '@/components/calendar/FAB';
import SegmentedControl from '@/components/common/SegmentedControl';
import { colors, fonts, space, type, radius } from '@/theme';
import { fmt, toISODate } from '@/utils/date';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import AddEventModal from '@/components/calendar/AddEventModal';

type ViewMode = 'month' | 'week' | 'day';

export default function CalendarScreen() {
  const [mode, setMode] = useState<ViewMode>('month');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [monthAnchor, setMonthAnchor] = useState(new Date());
  const [showAddEvent, setShowAddEvent] = useState(false);

  const rangeStart = mode === 'month' ? startOfMonth(monthAnchor) : startOfWeek(selectedDate);
  const rangeEnd = mode === 'month' ? endOfMonth(monthAnchor) : endOfWeek(selectedDate);
  const { eventsByDate, refresh } = useCalendarEvents(rangeStart, rangeEnd);
  const [showSuccess, setShowSuccess] = useState(false);
  const selectedIso = toISODate(selectedDate);
  const selectedDayEvents = eventsByDate[selectedIso] ?? [];

  const shiftPeriod = (dir: 1 | -1) => {
    if (mode === 'month') {
      const next = addMonths(monthAnchor, dir);
      setMonthAnchor(next);
    } else if (mode === 'week') {
      setSelectedDate(addWeeks(selectedDate, dir));
    } else {
      setSelectedDate(addDays(selectedDate, dir));
    }
  };

  const periodLabel =
    mode === 'month' ? fmt(monthAnchor, 'MMMM yyyy') : mode === 'week' ? `Week of ${fmt(startOfWeek(selectedDate), 'MMM d')}` : fmt(selectedDate, 'EEEE, MMM d');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Calendar</Text>
        <SegmentedControl
          value={mode}
          onChange={(v) => setMode(v)}
          options={[
            { label: 'Month', value: 'month' },
            { label: 'Week', value: 'week' },
            { label: 'Day', value: 'day' },
          ]}
        />
      </View>

      <View style={styles.navRow}>
        <Pressable onPress={() => shiftPeriod(-1)} style={styles.navBtn}>
          <Text style={styles.navArrow}>‹</Text>
        </Pressable>
        <Text style={styles.periodLabel}>{periodLabel}</Text>
        <Pressable onPress={() => shiftPeriod(1)} style={styles.navBtn}>
          <Text style={styles.navArrow}>›</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {mode === 'month' && (
          <MonthGrid
            monthDate={monthAnchor}
            selectedDate={selectedDate}
            onSelect={setSelectedDate}
            eventsByDate={eventsByDate}
          />
        )}
        {mode === 'week' && (
          <WeekStrip
            anchorDate={selectedDate}
            selectedDate={selectedDate}
            onSelect={setSelectedDate}
            eventsByDate={eventsByDate}
          />
        )}

        <View style={styles.agendaHeader}>
          <Text style={styles.agendaTitle}>{mode === 'day' ? 'Agenda' : fmt(selectedDate, 'EEEE, MMM d')}</Text>
          <Text style={styles.agendaCount}>{selectedDayEvents.length} events</Text>
        </View>
        <AgendaList events={selectedDayEvents} />
      </ScrollView>

      <FAB onPress={() => setShowAddEvent(true)} />
      <AddEventModal
        visible={showAddEvent}
        onClose={() => setShowAddEvent(false)}
        onSuccess={async () => {
          setShowAddEvent(false);

          await refresh();

          setShowSuccess(true);

          setTimeout(() => {
            setShowSuccess(false);
          }, 2500);
        }}
      />
      {showSuccess && (
        <View style={styles.successPopup}>
          <Text style={styles.successIcon}>✓</Text>

          <View>
            <Text style={styles.successTitle}>
              Event added successfully
            </Text>

            <Text style={styles.successSubtitle}>
              Your calendar has been updated.
            </Text>
          </View>
        </View>
      )}
    </SafeAreaView>
    
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: space.lg, paddingTop: space.sm, gap: space.md },
  title: { ...type.h1, color: colors.textPrimary },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.lg,
    marginTop: space.lg,
    marginBottom: space.md,
  },
  navBtn: { paddingHorizontal: space.md, paddingVertical: space.xs },
  navArrow: { fontSize: 22, color: colors.textSecondary },
  periodLabel: { fontFamily: fonts.mono, fontSize: 14, color: colors.textPrimary },
  content: { paddingHorizontal: space.lg, paddingBottom: space.xxxl * 2 },
  agendaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: space.xl,
    marginBottom: space.md,
  },
  agendaTitle: { ...type.h3, color: colors.textPrimary },
  agendaCount: { ...type.caption, color: colors.textTertiary },
  successPopup: {
  position: 'absolute',

  width: 160,
  height: 160,

  left: '50%',
  top: '50%',

  marginLeft: -80,
  marginTop: -80,

  alignItems: 'center',
  justifyContent: 'center',

  backgroundColor: colors.surface,

  borderWidth: 1,
  borderColor: colors.borderSoft,

  borderRadius: radius.lg,

  elevation: 12,

  padding: space.md,
},

successIcon: {
  fontSize: 32,
  color: colors.glow,

  marginBottom: space.sm,
},

successTitle: {
  ...type.bodyMedium,
  color: colors.textPrimary,

  textAlign: 'center',
},

successSubtitle: {
  ...type.caption,
  color: colors.textTertiary,

  textAlign: 'center',

  marginTop: 4,
},
});
