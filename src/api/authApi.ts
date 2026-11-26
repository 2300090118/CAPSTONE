import apiClient from './axios';
import type { AuthResponse, User } from '@/types';

export interface RegisterPayload {
  name: string;
  email: string;
  phone?: string;
  password: string;
  dateOfBirth?: string;
  gender?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export const authApi = {
  register: (data: RegisterPayload) => apiClient.post<AuthResponse>('/auth/register', data).then((r) => r.data),
  login: (data: LoginPayload) => apiClient.post<AuthResponse>('/auth/login', data).then((r) => r.data),
  logout: () => apiClient.post('/auth/logout').then((r) => r.data),
  getCurrentUser: () => apiClient.get<User>('/users/me').then((r) => r.data),
  updateProfile: (data: Partial<User>) => apiClient.put<User>('/users/me', data).then((r) => r.data),
};
