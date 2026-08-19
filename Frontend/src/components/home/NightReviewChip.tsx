import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, fonts, radius, shadow, space, type } from '@/theme';

interface NightReviewChipProps {
  time: string;
  completed: boolean;
}

export default function NightReviewChip({ time, completed }: NightReviewChipProps) {
  return (
    <View style={[styles.wrap, shadow.glow]}>
      <LinearGradient colors={colors.gradientGlow} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.orb}>
        <View style={styles.orbCore} />
      </LinearGradient>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{completed ? 'Night Review complete' : 'Night Review'}</Text>
        <Text style={styles.time}>{completed ? 'Logged for today' : `Tonight at ${time}`}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glowSoft,
    padding: space.md,
    gap: space.md,
  },
  orb: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  orbCore: { width: 14, height: 14, borderRadius: 7, backgroundColor: colors.bg, opacity: 0.85 },
  label: { ...type.captionMedium, color: colors.textSecondary },
  time: { fontFamily: fonts.mono, fontSize: 15, color: colors.textPrimary, marginTop: 2 },
});
