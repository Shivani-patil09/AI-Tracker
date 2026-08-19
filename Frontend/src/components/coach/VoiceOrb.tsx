import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, fonts, space, type } from '@/theme';
import type { VoiceStatus } from '@/types';

const statusLabel: Record<VoiceStatus, string> = {
  idle: 'Tap to talk',
  listening: 'Listening…',
  thinking: 'Thinking…',
  speaking: 'Speaking…',
};

export default function VoiceOrb({ status }: { status: VoiceStatus }) {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (status === 'idle') {
      pulse.setValue(1);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.18, duration: 700, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [status, pulse]);

  return (
    <View style={styles.wrap}>
      <Animated.View style={{ transform: [{ scale: pulse }] }}>
        <LinearGradient
          colors={status === 'idle' ? colors.gradientVoice : colors.gradientGlow}
          start={{ x: 0.1, y: 0.1 }}
          end={{ x: 0.9, y: 0.9 }}
          style={styles.orb}
        >
          <View style={styles.core} />
        </LinearGradient>
      </Animated.View>
      <Text style={styles.status}>{statusLabel[status]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: space.md },
  orb: { width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center' },
  core: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.bg, opacity: 0.8 },
  status: { fontFamily: fonts.mono, fontSize: 12.5, color: colors.textSecondary, letterSpacing: 0.5 },
});
