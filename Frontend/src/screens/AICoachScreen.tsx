import React, { useEffect, useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChatBubble from '@/components/coach/ChatBubble';
import TypingIndicator from '@/components/coach/TypingIndicator';
import ChatInputBar from '@/components/coach/ChatInputBar';
import VoiceOrb from '@/components/coach/VoiceOrb';
import { colors, fonts, space, type } from '@/theme';
import { getInitialReview, sendChatMessage } from '@/api/chatApi';
import type { ChatMessage, VoiceStatus } from '@/types';

export default function AICoachScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>('idle');
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    getInitialReview().then(setMessages);
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
  }, [messages, typing]);

  const handleSend = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);
    const reply = await sendChatMessage(text);
    setTyping(false);
    setMessages((prev) => [...prev, reply]);
  };

  const handleMicPress = () => {
    if (voiceStatus === 'idle') {
      setVoiceStatus('listening');
      setTimeout(() => setVoiceStatus('thinking'), 1600);
      setTimeout(() => setVoiceStatus('speaking'), 2600);
      setTimeout(() => setVoiceStatus('idle'), 4200);
    } else {
      setVoiceStatus('idle');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>AI Coach</Text>
        <Text style={styles.subtitle}>Your nightly review companion</Text>
      </View>

      {voiceStatus !== 'idle' && (
        <View style={styles.orbBanner}>
          <VoiceOrb status={voiceStatus} />
        </View>
      )}

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => <ChatBubble message={item} />}
          contentContainerStyle={styles.list}
          ListFooterComponent={typing ? <TypingIndicator /> : null}
          showsVerticalScrollIndicator={false}
        />
        <View style={styles.inputWrap}>
          <ChatInputBar onSend={handleSend} onMicPress={handleMicPress} micActive={voiceStatus !== 'idle'} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: space.lg, paddingTop: space.sm, paddingBottom: space.md },
  title: { ...type.h1, color: colors.textPrimary },
  subtitle: { fontFamily: fonts.mono, fontSize: 12, color: colors.textTertiary, marginTop: 2 },
  orbBanner: { alignItems: 'center', paddingVertical: space.lg, borderBottomWidth: 1, borderBottomColor: colors.borderSoft },
  list: { paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: space.lg },
  inputWrap: { paddingHorizontal: space.lg, paddingBottom: space.md },
});
