import { api } from '../lib/axios';
import { User } from '../types';

export const userService = {
  list: (params?: { page?: number; limit?: number; search?: string; role?: string }) =>
    api.get<{ data: User[]; meta: any }>('/users', { params }).then((r) => r.data),

  getById: (id: string) => api.get<{ data: User }>(`/users/${id}`).then((r) => r.data.data),

  updateStatus: (id: string, isActive: boolean) =>
    api.patch<{ data: User }>(`/users/${id}/status`, { isActive }).then((r) => r.data.data),

  updateRole: (id: string, role: 'customer' | 'admin') =>
    api.patch<{ data: User }>(`/users/${id}/role`, { role }).then((r) => r.data.data),

  remove: (id: string) => api.delete(`/users/${id}`),
};
