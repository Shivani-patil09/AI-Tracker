import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, shadow } from '@/theme';

export default function FAB({ onPress }: { onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.fab, shadow.glow]}>
      <Text style={styles.plus}>+</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.glow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus: { fontSize: 28, color: colors.textInverse, marginTop: -2 },
});
