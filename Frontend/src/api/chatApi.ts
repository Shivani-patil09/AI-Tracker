import { apiClient } from './client';
import type { ChatMessage } from '@/types';


export const getInitialReview = async (): Promise<ChatMessage[]> => {
  // No initial dummy conversation.
  // The chat starts empty for now.
  return [];
};


export const sendChatMessage = async (
  text: string
): Promise<ChatMessage> => {
  try {
    console.log('[Chat API] Sending user query to Orchestrator:', text);

    const response = await apiClient.post('/chat', {
      message: text,
    });

    console.log(
      '[Chat API] Response received from Orchestrator:',
      response.data
    );

    return {
      id: response.data.id ?? `reply-${Date.now()}`,
      role: 'assistant',
      kind: response.data.kind ?? 'question',
      text: response.data.reply,
      timestamp:
        response.data.timestamp ?? new Date().toISOString(),
    };

  } catch (error) {
    console.error(
      '[Chat API] Failed to send message to Orchestrator:',
      error
    );

    return {
      id: `error-${Date.now()}`,
      role: 'assistant',
      kind: 'question',
      text: 'Sorry, I could not connect to the AI Coach.',
      timestamp: new Date().toISOString(),
    };
  }
};