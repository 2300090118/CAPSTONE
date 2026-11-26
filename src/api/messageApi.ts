import apiClient from './axios';
import type { Conversation, Message } from '@/types';

export const messageApi = {
  getConversations: () => apiClient.get<Conversation[]>('/messages/conversations').then((r) => r.data),
  getMessages: (conversationId: number) => apiClient.get<Message[]>(`/messages/${conversationId}`).then((r) => r.data),
  sendMessage: (data: { conversationId: number; content: string }) => apiClient.post<Message>('/messages', data).then((r) => r.data),
};
