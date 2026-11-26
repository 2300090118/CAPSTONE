import apiClient from './axios';
import type { User, HealthProfile } from '@/types';

export const userApi = {
  getMe: () => apiClient.get<User>('/users/me').then((r) => r.data),
  updateMe: (data: Partial<User>) => apiClient.put<User>('/users/me', data).then((r) => r.data),
  getHealthProfile: () => apiClient.get<HealthProfile>('/health/profile').then((r) => r.data),
  updateHealthProfile: (data: Partial<HealthProfile>) => apiClient.put<HealthProfile>('/health/profile', data).then((r) => r.data),
};
