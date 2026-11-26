import apiClient from './axios';
import type { HealthProfile, HealthMetric } from '@/types';

export const healthApi = {
  getProfile: () => apiClient.get<HealthProfile>('/health/profile').then((r) => r.data),
  updateProfile: (data: Partial<HealthProfile>) => apiClient.put<HealthProfile>('/health/profile', data).then((r) => r.data),
  getMetrics: () => apiClient.get<HealthMetric[]>('/health/metrics').then((r) => r.data),
  addMetric: (data: Omit<HealthMetric, 'id'>) => apiClient.post<HealthMetric>('/health/metrics', data).then((r) => r.data),
};
