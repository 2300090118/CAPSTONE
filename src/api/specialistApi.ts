import apiClient from './axios';
import type { Specialist, Review, SpecialistType } from '@/types';

export interface SpecialistQuery {
  search?: string;
  type?: SpecialistType | 'ALL';
  experience?: string;
  rating?: number;
  availability?: string;
  sort?: string;
  page?: number;
  size?: number;
}

export const specialistApi = {
  list: (params?: SpecialistQuery) => apiClient.get<Specialist[]>('/specialists', { params }).then((r) => r.data),
  getById: (id: number) => apiClient.get<Specialist>(`/specialists/${id}`).then((r) => r.data),
  getReviews: (id: number) => apiClient.get<Review[]>(`/specialists/${id}/reviews`).then((r) => r.data),
};
