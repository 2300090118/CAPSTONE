import apiClient from './axios';
import type { Notification } from '@/types';

export const notificationApi = {
  list: () => apiClient.get<Notification[]>('/notifications').then((r) => r.data),
  markAsRead: (id: number) => apiClient.put(`/notifications/${id}/read`).then((r) => r.data),
};
