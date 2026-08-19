import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, space } from '@/theme';

interface ChatInputBarProps {
  onSend: (text: string) => void;
  onMicPress: () => void;
  micActive: boolean;
}

export default function ChatInputBar({ onSend, onMicPress, micActive }: ChatInputBarProps) {
  const [text, setText] = useState('');

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText('');
  };

  return (
    <View style={styles.wrap}>
      <Pressable onPress={onMicPress} style={[styles.micButton, micActive && styles.micButtonActive]}>
        <View style={[styles.micDot, micActive && styles.micDotActive]} />
      </Pressable>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Message your coach…"
        placeholderTextColor={colors.textTertiary}
        style={styles.input}
        multiline
      />
      <Pressable onPress={handleSend} style={[styles.sendButton, !text.trim() && styles.sendButtonDisabled]} disabled={!text.trim()}>
        <Text style={styles.sendArrow}>↑</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: space.sm,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: space.sm,
  },
  micButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surfaceHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micButtonActive: { backgroundColor: colors.violet },
  micDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.violet },
  micDotActive: { backgroundColor: colors.textInverse },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 15,
    maxHeight: 100,
    paddingHorizontal: space.sm,
    paddingVertical: space.sm,
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.glow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: { backgroundColor: colors.surfaceHigh },
  sendArrow: { fontSize: 17, color: colors.textInverse, fontWeight: '700' },
});
