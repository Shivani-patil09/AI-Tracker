import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, space, type } from '@/theme';
import { fmt, greetingForHour } from '@/utils/date';

interface GreetingHeaderProps {
  name?: string;
}

export default function GreetingHeader({ name = 'Shivani' }: GreetingHeaderProps) {
  const now = new Date();
  return (
    <View style={styles.wrap}>
      <Text style={styles.date}>{fmt(now, 'EEEE, MMMM d').toUpperCase()}</Text>
      <Text style={styles.greeting}>
        {greetingForHour(now.getHours())}, {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: space.xl },
  date: { fontFamily: fonts.mono, fontSize: 12, letterSpacing: 1.5, color: colors.textTertiary, marginBottom: space.xs },
  greeting: { ...type.h1, color: colors.textPrimary },
});
