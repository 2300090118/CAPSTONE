import apiClient from './axios';
import type { AdminStats, User, Appointment, Specialist } from '@/types';

export const adminApi = {
  getStats: () => apiClient.get<AdminStats>('/admin/statistics').then((r) => r.data),
  getUsers: () => apiClient.get<User[]>('/admin/users').then((r) => r.data),
  getSpecialists: () => apiClient.get<Specialist[]>('/admin/specialists').then((r) => r.data),
  approveSpecialist: (id: number) => apiClient.put(`/admin/specialists/${id}/approve`).then((r) => r.data),
  rejectSpecialist: (id: number) => apiClient.put(`/admin/specialists/${id}/reject`).then((r) => r.data),
  getAppointments: () => apiClient.get<Appointment[]>('/admin/appointments').then((r) => r.data),
};
