import apiClient from './axios';
import type { Appointment } from '@/types';

export interface CreateAppointmentPayload {
  specialistId: number;
  date: string;
  time: string;
  type: 'VIDEO' | 'IN_PERSON';
  notes?: string;
  reason?: string;
}

export const appointmentApi = {
  list: () => apiClient.get<Appointment[]>('/appointments').then((r) => r.data),
  getById: (id: number) => apiClient.get<Appointment>(`/appointments/${id}`).then((r) => r.data),
  create: (data: CreateAppointmentPayload) => apiClient.post<Appointment>('/appointments', data).then((r) => r.data),
  update: (id: number, data: Partial<Appointment>) => apiClient.put<Appointment>(`/appointments/${id}`, data).then((r) => r.data),
  cancel: (id: number) => apiClient.delete(`/appointments/${id}`).then((r) => r.data),
};
