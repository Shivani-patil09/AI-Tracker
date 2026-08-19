import { simulateLatency, USE_DUMMY_DATA } from './client';
import { dummyChat } from './dummyData';
import type { ChatMessage } from '@/types';

// Talks to the Orchestrator Service's voice/conversation endpoint,
// which coordinates the LLM, Calendar and Life Data services per the
// SRS end-to-end flow (section 9). Dummy mode replays a scripted
// Night Review conversation so the UI can be built and demoed before
// the Orchestrator is live.
export const getInitialReview = async (): Promise<ChatMessage[]> => {
  if (USE_DUMMY_DATA) {
    return simulateLatency(dummyChat, 500);
  }
  throw new Error('Orchestrator endpoint not configured yet.');
};

const canned: string[] = [
  "Got it — logged. What time did you wind down last night, roughly?",
  "Thanks. And on a quick scale — great, good, okay, low, or rough — how would you describe today's mood?",
  "Noted, I've saved that to today's log. Anything you want to jot down before we close out the day?",
  "Perfect, that's everything I needed. Night Review complete — see you tomorrow.",
];
let cannedIndex = 0;

export const sendChatMessage = async (_text: string): Promise<ChatMessage> => {
  const reply = canned[cannedIndex % canned.length];
  cannedIndex += 1;
  const message: ChatMessage = {
    id: `reply-${Date.now()}`,
    role: 'assistant',
    kind: 'question',
    text: reply,
    timestamp: new Date().toISOString(),
  };
  return simulateLatency(message, 900);
};
