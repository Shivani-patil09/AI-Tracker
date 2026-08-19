import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, space, type } from '@/theme';
import type { ChatMessage } from '@/types';

export default function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return (
    <View style={[styles.row, isUser ? styles.rowUser : styles.rowAssistant]}>
      {!isUser && <View style={styles.avatar} />}
      <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleAssistant]}>
        {message.kind === 'summary' && <Text style={styles.kicker}>NIGHT REVIEW SUMMARY</Text>}
        <Text style={[styles.text, isUser && styles.textUser]}>{message.text}</Text>
        <Text style={[styles.time, isUser && styles.timeUser]}>{time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', marginBottom: space.md, alignItems: 'flex-end', gap: space.sm },
  rowAssistant: { justifyContent: 'flex-start' },
  rowUser: { justifyContent: 'flex-end' },
  avatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.violet,
    opacity: 0.85,
  },
  bubble: {
    maxWidth: '78%',
    borderRadius: radius.lg,
    paddingHorizontal: space.md,
    paddingVertical: space.sm + 2,
  },
  bubbleAssistant: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    borderBottomLeftRadius: 4,
  },
  bubbleUser: {
    backgroundColor: colors.violet,
    borderBottomRightRadius: 4,
  },
  kicker: { fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1, color: colors.glow, marginBottom: 4 },
  text: { ...type.body, color: colors.textPrimary },
  textUser: { color: colors.textInverse },
  time: { ...type.caption, color: colors.textTertiary, marginTop: 4, fontSize: 10.5 },
  timeUser: { color: '#0A0D1399', textAlign: 'right' },
});
