import { api } from '../lib/axios';
import { User } from '../types';

interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export const authService = {
  register: (payload: { name: string; email: string; password: string; phone?: string }) =>
    api.post<{ data: AuthResponse }>('/auth/register', payload).then((r) => r.data.data),

  login: (payload: { email: string; password: string }) =>
    api.post<{ data: AuthResponse }>('/auth/login', payload).then((r) => r.data.data),

  adminLogin: (payload: { email: string; password: string }) =>
    api.post<{ data: AuthResponse }>('/auth/admin/login', payload).then((r) => r.data.data),

  logout: () => api.post('/auth/logout'),

  getMe: () => api.get<{ data: User }>('/auth/me').then((r) => r.data.data),

  updateProfile: (payload: { name?: string; phone?: string }) =>
    api.put<{ data: User }>('/auth/profile', payload).then((r) => r.data.data),

  changePassword: (payload: { currentPassword: string; newPassword: string }) =>
    api.put('/auth/change-password', payload),

  forgotPassword: (email: string) =>
    api.post<{ data: { demoResetToken?: string } }>('/auth/forgot-password', { email }).then((r) => r.data.data),

  resetPassword: (payload: { token: string; password: string }) => api.post('/auth/reset-password', payload),
};
