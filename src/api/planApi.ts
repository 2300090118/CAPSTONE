import apiClient from './axios';
import type { WorkoutPlan, DietPlan, PhysiotherapyPlan, WellnessPlan } from '@/types';

export const planApi = {
  list: () => apiClient.get('/plans').then((r) => r.data),
  getById: (id: number) => apiClient.get(`/plans/${id}`).then((r) => r.data),
  create: (data: unknown) => apiClient.post('/plans', data).then((r) => r.data),
  update: (id: number, data: unknown) => apiClient.put(`/plans/${id}`, data).then((r) => r.data),
  remove: (id: number) => apiClient.delete(`/plans/${id}`).then((r) => r.data),
};

export type { WorkoutPlan, DietPlan, PhysiotherapyPlan, WellnessPlan };
