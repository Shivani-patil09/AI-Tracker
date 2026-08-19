import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { colors, space, type, radius } from '@/theme';
import DateTimePickerField from '@/components/calendar/DateTimePickerField';
import { createEvent } from '@/api/calendarApi';

interface AddEventModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface FormErrors {
  title?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  description?: string;
  location?: string;
}

const TITLE_MAX_LENGTH = 100;
const DESCRIPTION_MAX_LENGTH = 1000;
const LOCATION_MAX_LENGTH = 200;

export default function AddEventModal({
  visible,
  onClose,
  onSuccess,
}: AddEventModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');

  const [date, setDate] = useState(new Date());
  const [startTime, setStartTime] = useState(() => {
    const value = new Date();
    value.setMinutes(
      Math.ceil(value.getMinutes() / 5) * 5,
      0,
      0
    );
    return value;
  });

  const [endTime, setEndTime] = useState(() => {
    const value = new Date();
    value.setMinutes(
      Math.ceil(value.getMinutes() / 5) * 5 + 60,
      0,
      0
    );
    return value;
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  /*
   * Combine the selected calendar date with a selected time.
   */
  const combineDateAndTime = (
    selectedDate: Date,
    selectedTime: Date
  ) => {
    const result = new Date(selectedDate);

    result.setHours(
      selectedTime.getHours(),
      selectedTime.getMinutes(),
      0,
      0
    );

    return result;
  };

  /*
   * Start and end datetime for the eventual Google Calendar event.
   *
   * If the end time is earlier than the start time,
   * we treat it as an overnight event.
   *
   * Example:
   *
   * Aug 9, 11 PM → Aug 10, 1 AM
   */
  const eventStart = useMemo(
    () => combineDateAndTime(date, startTime),
    [date, startTime]
  );

  const eventEnd = useMemo(() => {
    const result = combineDateAndTime(date, endTime);

    if (result <= eventStart) {
      result.setDate(result.getDate() + 1);
    }

    return result;
  }, [date, endTime, eventStart]);

  /*
   * Whether the selected event crosses midnight.
   */
  const isOvernightEvent = eventEnd.getDate() !== eventStart.getDate();

  /*
   * Validation
   */
  const errors = useMemo<FormErrors>(() => {
    const validationErrors: FormErrors = {};

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    const trimmedLocation = location.trim();

    // -------------------------
    // TITLE
    // -------------------------

    if (!trimmedTitle) {
      validationErrors.title = 'Title is required.';
    } else if (trimmedTitle.length > TITLE_MAX_LENGTH) {
      validationErrors.title = `Title cannot exceed ${TITLE_MAX_LENGTH} characters.`;
    }

    // -------------------------
    // DESCRIPTION
    // -------------------------

    if (trimmedDescription.length > DESCRIPTION_MAX_LENGTH) {
      validationErrors.description = `Description cannot exceed ${DESCRIPTION_MAX_LENGTH} characters.`;
    }

    // -------------------------
    // LOCATION
    // -------------------------

    if (trimmedLocation.length > LOCATION_MAX_LENGTH) {
      validationErrors.location = `Location cannot exceed ${LOCATION_MAX_LENGTH} characters.`;
    }

    // -------------------------
    // DATE
    // -------------------------

    const today = new Date();

    const selectedDay = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );

    const todayOnly = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    if (selectedDay < todayOnly) {
      validationErrors.date =
        'Event date cannot be in the past.';
    }

    // -------------------------
    // START TIME
    // -------------------------

    if (selectedDay.getTime() === todayOnly.getTime()) {
      if (eventStart <= today) {
        validationErrors.startTime =
          'Start time must be in the future.';
      }
    }

    return validationErrors;
  }, [
    title,
    description,
    location,
    date,
    eventStart,
  ]);

  const hasErrors = Object.keys(errors).length > 0;

  const canSubmit =
    title.trim().length > 0 &&
    title.trim().length <= TITLE_MAX_LENGTH &&
    description.trim().length <= DESCRIPTION_MAX_LENGTH &&
    location.trim().length <= LOCATION_MAX_LENGTH &&
    !hasErrors;

  /*
   * Handle Add Event
   */
  const handleAddEvent = async () => {
    setSubmitted(true);

    if (!canSubmit || isSubmitting) {
      return;
    }

    try {
      setIsSubmitting(true);

      const createdEvent = await createEvent({
        summary: title.trim(),
        description: description.trim() || null,
        location: location.trim() || null,
        start: eventStart.toISOString(),
        end: eventEnd.toISOString(),
      });

      console.log('EVENT CREATED:', createdEvent);

      // Event was successfully created.
      onSuccess();
    } catch (error) {
      console.error('FAILED TO CREATE EVENT:', error);

      // We'll add proper error UI next.
    } finally {
      setIsSubmitting(false);
    }
  };

  /*
   * Helper for showing errors only after
   * the user has interacted with the form
   * or attempted submission.
   */
  const showError = (error?: string) => {
    if (!submitted || !error) {
      return null;
    }

    return (
      <Text style={styles.errorText}>
        {error}
      </Text>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        {/* Blurred / dark background */}
        <View
          style={styles.backdrop}
          pointerEvents="none"
        />

        {/* Modal */}
        <View style={styles.modal}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}
            <View style={styles.header}>
              <View>
                <Text style={styles.title}>
                  Add Event
                </Text>

                <Text style={styles.subtitle}>
                  Add something to your calendar
                </Text>
              </View>

              <Pressable
                onPress={onClose}
                style={styles.closeButton}
                hitSlop={10}
              >
                <Text style={styles.close}>
                  ×
                </Text>
              </Pressable>
            </View>

            {/* ========================= */}
            {/* TITLE */}
            {/* ========================= */}

            <Text style={styles.label}>
              Title
            </Text>

            <TextInput
              style={[
                styles.input,
                submitted &&
                  errors.title &&
                  styles.inputError,
              ]}
              placeholder="Event title"
              placeholderTextColor={
                colors.textTertiary
              }
              value={title}
              onChangeText={setTitle}
              maxLength={TITLE_MAX_LENGTH}
            />

            {errors.title && (
              <Text style={styles.errorText}>
                {errors.title}
              </Text>
            )}

            <Text style={styles.characterCount}>
              {title.length}/{TITLE_MAX_LENGTH}
            </Text>

            {/* ========================= */}
            {/* DATE */}
            {/* ========================= */}

            <Text style={styles.label}>
              Date
            </Text>

            <DateTimePickerField
              value={date}
              mode="date"
              onChange={setDate}
            />

            {errors.date && (
              <Text style={styles.errorText}>
                {errors.date}
              </Text>
            )}

            {/* ========================= */}
            {/* TIME */}
            {/* ========================= */}

            <Text style={styles.label}>
              Time
            </Text>

            <View style={styles.timeRow}>
              {/* START */}
              <View style={styles.timeContainer}>
                <Text style={styles.timeLabel}>
                  Start
                </Text>

                <DateTimePickerField
                  value={startTime}
                  mode="time"
                  onChange={setStartTime}
                />

                {errors.startTime && (
                  <Text style={styles.errorText}>
                    {errors.startTime}
                  </Text>
                )}
              </View>

              {/* END */}
              <View style={styles.timeContainer}>
                <Text style={styles.timeLabel}>
                  End
                </Text>

                <DateTimePickerField
                  value={endTime}
                  mode="time"
                  onChange={setEndTime}
                />

                {errors.endTime && (
                  <Text style={styles.errorText}>
                    {errors.endTime}
                  </Text>
                )}
              </View>
            </View>

            {/* Overnight indicator */}
            {isOvernightEvent && (
              <View style={styles.overnightNotice}>
                <Text style={styles.overnightText}>
                  This event ends the next day.
                </Text>
              </View>
            )}

            {/* ========================= */}
            {/* DESCRIPTION */}
            {/* ========================= */}

            <Text style={styles.label}>
              Description
            </Text>

            <TextInput
              style={[
                styles.input,
                styles.descriptionInput,
                submitted &&
                  errors.description &&
                  styles.inputError,
              ]}
              placeholder="Add a description..."
              placeholderTextColor={
                colors.textTertiary
              }
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
              maxLength={DESCRIPTION_MAX_LENGTH}
            />

            {errors.description && (
              <Text style={styles.errorText}>
                {errors.description}
              </Text>
            )}

            <Text style={styles.characterCount}>
              {description.length}/{DESCRIPTION_MAX_LENGTH}
            </Text>

            {/* ========================= */}
            {/* LOCATION */}
            {/* ========================= */}

            <Text style={styles.label}>
              Location
            </Text>

            <TextInput
              style={[
                styles.input,
                submitted &&
                  errors.location &&
                  styles.inputError,
              ]}
              placeholder="Add location (optional)"
              placeholderTextColor={
                colors.textTertiary
              }
              value={location}
              onChangeText={setLocation}
              maxLength={LOCATION_MAX_LENGTH}
            />

            {errors.location && (
              <Text style={styles.errorText}>
                {errors.location}
              </Text>
            )}

            {/* ========================= */}
            {/* ADD EVENT */}
            {/* ========================= */}

            <Pressable
              style={[
                styles.addButton,
                (!canSubmit || isSubmitting) &&
                  styles.addButtonDisabled,
              ]}
              onPress={handleAddEvent}
              disabled={!canSubmit || isSubmitting}
            >
              <Text
                style={[
                  styles.addButtonText,
                  (!canSubmit || isSubmitting) &&
                    styles.addButtonTextDisabled,
                ]}
              >
                {isSubmitting ? 'Adding Event...' : 'Add Event'}
              </Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.lg,
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.38)',
  },

  modal: {
    width: '100%',
    maxWidth: 430,
    maxHeight: '88%',

    backgroundColor: colors.surface,

    borderRadius: radius.lg,

    borderWidth: 1,
    borderColor: colors.borderSoft,

    padding: space.lg,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',

    marginBottom: space.lg,
  },

  title: {
    ...type.h2,
    color: colors.textPrimary,
  },

  subtitle: {
    ...type.caption,
    color: colors.textTertiary,
    marginTop: 4,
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
    lineHeight: 26,
    color: colors.textSecondary,
  },

  label: {
    ...type.captionMedium,

    color: colors.textSecondary,

    marginBottom: space.xs,
    marginTop: space.sm,
  },

  input: {
    backgroundColor: colors.bg,

    borderWidth: 1,
    borderColor: colors.border,

    borderRadius: radius.md,

    paddingHorizontal: space.md,
    paddingVertical: space.md,

    color: colors.textPrimary,

    marginBottom: space.xs,
  },

  inputError: {
    borderColor: colors.glow,
  },

  descriptionInput: {
    height: 90,
    paddingTop: space.md,
  },

  characterCount: {
    ...type.caption,

    color: colors.textTertiary,

    textAlign: 'right',

    marginBottom: space.xs,
  },

  errorText: {
    ...type.caption,

    color: colors.glow,

    marginBottom: space.xs,
  },

  timeRow: {
    flexDirection: 'row',
    gap: space.md,
  },

  timeContainer: {
    flex: 1,
  },

  timeLabel: {
    ...type.caption,

    color: colors.textTertiary,

    marginBottom: space.xs,
  },

  overnightNotice: {
    backgroundColor: colors.bg,

    borderRadius: radius.md,

    paddingHorizontal: space.md,
    paddingVertical: space.sm,

    marginTop: space.xs,
  },

  overnightText: {
    ...type.caption,

    color: colors.textSecondary,
  },

  addButton: {
    backgroundColor: colors.glow,

    borderRadius: radius.md,

    paddingVertical: space.md,

    alignItems: 'center',

    marginTop: space.md,
  },

  addButtonDisabled: {
    opacity: 0.45,
  },

  addButtonText: {
    ...type.bodyMedium,

    color: colors.textInverse,
  },

  addButtonTextDisabled: {
    color: colors.textTertiary,
  },
});