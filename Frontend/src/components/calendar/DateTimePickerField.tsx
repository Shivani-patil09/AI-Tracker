import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, space, type, radius } from '@/theme';

interface Props {
  value: Date;
  mode: 'date' | 'time';
  onChange: (date: Date) => void;
}

export default function DateTimePickerField({
  value,
  mode,
  onChange,
}: Props) {
  const [visible, setVisible] = useState(false);

  // -------------------------
  // DATE PICKER STATE
  // -------------------------

  const [displayMonth, setDisplayMonth] = useState(
    new Date(value.getFullYear(), value.getMonth(), 1)
  );

  // -------------------------
  // TIME PICKER STATE
  // -------------------------

  const get12Hour = (date: Date) => {
    const hours = date.getHours();

    if (hours === 0) return 12;
    if (hours > 12) return hours - 12;

    return hours;
  };

  const getPeriod = (date: Date): 'AM' | 'PM' => {
    return date.getHours() >= 12 ? 'PM' : 'AM';
  };

  const [selectedHour, setSelectedHour] = useState(
    get12Hour(value)
  );

  const [selectedMinute, setSelectedMinute] = useState(
    Math.floor(value.getMinutes() / 5) * 5
  );

  const [selectedPeriod, setSelectedPeriod] = useState<
    'AM' | 'PM'
  >(getPeriod(value));

  // -------------------------
  // OPEN / CLOSE
  // -------------------------

  const openPicker = () => {
    if (mode === 'date') {
      setDisplayMonth(
        new Date(
          value.getFullYear(),
          value.getMonth(),
          1
        )
      );
    } else {
      setSelectedHour(get12Hour(value));
      setSelectedMinute(
        Math.floor(value.getMinutes() / 5) * 5
      );
      setSelectedPeriod(getPeriod(value));
    }

    setVisible(true);
  };

  const closePicker = () => {
    setVisible(false);
  };

  // -------------------------
  // DATE FUNCTIONS
  // -------------------------

  const previousMonth = () => {
    setDisplayMonth(
      new Date(
        displayMonth.getFullYear(),
        displayMonth.getMonth() - 1,
        1
      )
    );
  };

  const nextMonth = () => {
    setDisplayMonth(
      new Date(
        displayMonth.getFullYear(),
        displayMonth.getMonth() + 1,
        1
      )
    );
  };

  const selectDate = (day: number) => {
    const selected = new Date(
      displayMonth.getFullYear(),
      displayMonth.getMonth(),
      day,
      value.getHours(),
      value.getMinutes(),
      0,
      0
    );

    onChange(selected);
    setVisible(false);
  };

  const monthName = displayMonth.toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const firstDay = new Date(
    displayMonth.getFullYear(),
    displayMonth.getMonth(),
    1
  ).getDay();

  const daysInMonth = new Date(
    displayMonth.getFullYear(),
    displayMonth.getMonth() + 1,
    0
  ).getDate();

  const days: (number | null)[] = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  const isSelectedDate = (day: number) =>
    value.getFullYear() === displayMonth.getFullYear() &&
    value.getMonth() === displayMonth.getMonth() &&
    value.getDate() === day;

  // -------------------------
  // TIME FUNCTIONS
  // -------------------------

  const confirmTime = () => {
    let hours = selectedHour;

    if (selectedPeriod === 'AM') {
      if (hours === 12) {
        hours = 0;
      }
    } else {
      if (hours !== 12) {
        hours += 12;
      }
    }

    const updated = new Date(value);

    updated.setHours(
      hours,
      selectedMinute,
      0,
      0
    );

    onChange(updated);
    setVisible(false);
  };

  const hours = Array.from(
    { length: 12 },
    (_, index) => index + 1
  );

  const minutes = Array.from(
    { length: 12 },
    (_, index) => index * 5
  );

  // -------------------------
  // FIELD DISPLAY
  // -------------------------

  const displayValue =
    mode === 'date'
      ? value.toLocaleDateString('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      : value.toLocaleTimeString('en-IN', {
          hour: 'numeric',
          minute: '2-digit',
        });

  return (
    <>
      {/* FIELD */}

      <Pressable
        style={styles.field}
        onPress={openPicker}
      >
        <Text style={styles.fieldText}>
          {displayValue}
        </Text>

        <Text style={styles.arrow}>▾</Text>
      </Pressable>

      {/* PICKER MODAL */}

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={closePicker}
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>

            {/* HEADER */}

            <View style={styles.header}>
              <Text style={styles.title}>
                {mode === 'date'
                  ? 'Select Date'
                  : 'Select Time'}
              </Text>

              <Pressable
                onPress={closePicker}
                style={styles.closeButton}
              >
                <Text style={styles.close}>
                  ×
                </Text>
              </Pressable>
            </View>

            {/* ===================== */}
            {/* DATE PICKER */}
            {/* ===================== */}

            {mode === 'date' && (
              <>
                {/* MONTH NAVIGATION */}

                <View style={styles.monthHeader}>
                  <Pressable
                    onPress={previousMonth}
                    style={styles.navigationButton}
                  >
                    <Text style={styles.navigationText}>
                      ‹
                    </Text>
                  </Pressable>

                  <Text style={styles.monthTitle}>
                    {monthName}
                  </Text>

                  <Pressable
                    onPress={nextMonth}
                    style={styles.navigationButton}
                  >
                    <Text style={styles.navigationText}>
                      ›
                    </Text>
                  </Pressable>
                </View>

                {/* WEEKDAYS */}

                <View style={styles.weekRow}>
                  {[
                    'S',
                    'M',
                    'T',
                    'W',
                    'T',
                    'F',
                    'S',
                  ].map((day, index) => (
                    <View
                      key={index}
                      style={styles.dayCell}
                    >
                      <Text style={styles.weekday}>
                        {day}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* CALENDAR */}

                <View style={styles.calendarGrid}>
                  {days.map((day, index) => (
                    <View
                      key={index}
                      style={styles.dayCell}
                    >
                      {day !== null && (
                        <Pressable
                          onPress={() =>
                            selectDate(day)
                          }
                          style={[
                            styles.dayButton,
                            isSelectedDate(day) &&
                              styles.selectedDay,
                          ]}
                        >
                          <Text
                            style={[
                              styles.dayText,
                              isSelectedDate(day) &&
                                styles.selectedDayText,
                            ]}
                          >
                            {day}
                          </Text>
                        </Pressable>
                      )}
                    </View>
                  ))}
                </View>

                {/* FOOTER */}

                <View style={styles.footer}>
                  <Pressable
                    onPress={closePicker}
                    style={styles.cancelButton}
                  >
                    <Text style={styles.cancelText}>
                      Cancel
                    </Text>
                  </Pressable>
                </View>
              </>
            )}

            {/* ===================== */}
            {/* TIME PICKER */}
            {/* ===================== */}

            {mode === 'time' && (
              <>
                {/* CURRENT TIME */}

                <View style={styles.timePreview}>
                  <Text style={styles.timePreviewText}>
                    {String(selectedHour).padStart(
                      2,
                      '0'
                    )}
                    :
                    {String(selectedMinute).padStart(
                      2,
                      '0'
                    )}
                  </Text>

                  <Text style={styles.timePreviewPeriod}>
                    {selectedPeriod}
                  </Text>
                </View>

                {/* AM / PM */}

                <View style={styles.periodContainer}>
                  {(['AM', 'PM'] as const).map(
                    (period) => (
                      <Pressable
                        key={period}
                        onPress={() =>
                          setSelectedPeriod(period)
                        }
                        style={[
                          styles.periodButton,
                          selectedPeriod === period &&
                            styles.periodButtonActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.periodText,
                            selectedPeriod === period &&
                              styles.periodTextActive,
                          ]}
                        >
                          {period}
                        </Text>
                      </Pressable>
                    )
                  )}
                </View>

                {/* HOURS */}

                <Text style={styles.sectionLabel}>
                  Hour
                </Text>

                <View style={styles.timeGrid}>
                  {hours.map((hour) => (
                    <Pressable
                      key={hour}
                      onPress={() =>
                        setSelectedHour(hour)
                      }
                      style={[
                        styles.timeOption,
                        selectedHour === hour &&
                          styles.timeOptionActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.timeOptionText,
                          selectedHour === hour &&
                            styles.timeOptionTextActive,
                        ]}
                      >
                        {hour}
                      </Text>
                    </Pressable>
                  ))}
                </View>

                {/* MINUTES */}

                <Text style={styles.sectionLabel}>
                  Minute
                </Text>

                <View style={styles.timeGrid}>
                  {minutes.map((minute) => (
                    <Pressable
                      key={minute}
                      onPress={() =>
                        setSelectedMinute(minute)
                      }
                      style={[
                        styles.timeOption,
                        selectedMinute === minute &&
                          styles.timeOptionActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.timeOptionText,
                          selectedMinute === minute &&
                            styles.timeOptionTextActive,
                        ]}
                      >
                        {String(minute).padStart(
                          2,
                          '0'
                        )}
                      </Text>
                    </Pressable>
                  ))}
                </View>

                {/* FOOTER */}

                <View style={styles.timeFooter}>
                  <Pressable
                    onPress={closePicker}
                    style={styles.cancelButton}
                  >
                    <Text style={styles.cancelText}>
                      Cancel
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={confirmTime}
                    style={styles.doneButton}
                  >
                    <Text style={styles.doneText}>
                      Done
                    </Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  /* FIELD */

  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    backgroundColor: colors.bg,

    borderWidth: 1,
    borderColor: colors.border,

    borderRadius: radius.md,

    paddingHorizontal: space.md,
    paddingVertical: space.md,
  },

  fieldText: {
    ...type.bodyMedium,
    color: colors.textPrimary,
  },

  arrow: {
    fontSize: 16,
    color: colors.textTertiary,
  },

  /* MODAL */

  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: 'rgba(0,0,0,0.65)',

    paddingHorizontal: space.lg,
  },

  modal: {
    width: '100%',
    maxWidth: 380,
    maxHeight: '90%',

    backgroundColor: colors.surface,

    borderRadius: radius.lg,

    borderWidth: 1,
    borderColor: colors.borderSoft,

    padding: space.lg,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: space.lg,
  },

  title: {
    ...type.h2,
    color: colors.textPrimary,
  },

  closeButton: {
    width: 34,
    height: 34,

    borderRadius: 17,

    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: colors.bg,
  },

  close: {
    fontSize: 24,
    color: colors.textSecondary,
  },

  /* DATE */

  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: space.md,
  },

  monthTitle: {
    ...type.bodyMedium,
    color: colors.textPrimary,
  },

  navigationButton: {
    width: 36,
    height: 36,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: radius.md,

    backgroundColor: colors.bg,
  },

  navigationText: {
    fontSize: 26,
    color: colors.textPrimary,
  },

  weekRow: {
    flexDirection: 'row',
  },

  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  dayCell: {
    width: '14.2857%',
    height: 44,

    alignItems: 'center',
    justifyContent: 'center',
  },

  weekday: {
    ...type.captionMedium,
    color: colors.textTertiary,
  },

  dayButton: {
    width: 36,
    height: 36,

    borderRadius: 18,

    alignItems: 'center',
    justifyContent: 'center',
  },

  selectedDay: {
    backgroundColor: colors.glow,
  },

  dayText: {
    ...type.bodyMedium,
    color: colors.textPrimary,
  },

  selectedDayText: {
    color: colors.textInverse,
  },

  /* TIME */

  timePreview: {
    alignItems: 'center',
    justifyContent: 'center',

    marginBottom: space.md,
  },

  timePreviewText: {
    fontSize: 42,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  timePreviewPeriod: {
    ...type.bodyMedium,
    color: colors.glow,
    marginTop: 2,
  },

  periodContainer: {
    flexDirection: 'row',

    backgroundColor: colors.bg,

    borderRadius: radius.md,

    padding: 4,

    marginBottom: space.md,
  },

  periodButton: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',

    paddingVertical: space.sm,

    borderRadius: radius.md,
  },

  periodButtonActive: {
    backgroundColor: colors.glow,
  },

  periodText: {
    ...type.bodyMedium,
    color: colors.textTertiary,
  },

  periodTextActive: {
    color: colors.textInverse,
  },

  sectionLabel: {
    ...type.captionMedium,
    color: colors.textSecondary,

    marginBottom: space.xs,
    marginTop: space.sm,
  },

  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    gap: 6,
  },

  timeOption: {
    width: '15.5%',
    minHeight: 38,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: radius.md,

    backgroundColor: colors.bg,
  },

  timeOptionActive: {
    backgroundColor: colors.glow,
  },

  timeOptionText: {
    ...type.bodyMedium,
    color: colors.textPrimary,
  },

  timeOptionTextActive: {
    color: colors.textInverse,
  },

  /* FOOTERS */

  footer: {
    alignItems: 'flex-end',

    marginTop: space.md,
  },

  timeFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',

    marginTop: space.lg,

    gap: space.sm,
  },

  cancelButton: {
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
  },

  cancelText: {
    ...type.bodyMedium,
    color: colors.textSecondary,
  },

  doneButton: {
    backgroundColor: colors.glow,

    borderRadius: radius.md,

    paddingHorizontal: space.lg,
    paddingVertical: space.sm,
  },

  doneText: {
    ...type.bodyMedium,
    color: colors.textInverse,
  },
});