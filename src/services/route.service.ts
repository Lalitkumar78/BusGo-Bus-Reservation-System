import { api } from '../lib/axios';
import { RouteInfo } from '../types';

export const routeService = {
  listCities: () => api.get<{ data: string[] }>('/routes/cities').then((r) => r.data.data),

  list: (params?: { page?: number; limit?: number }) =>
    api.get<{ data: RouteInfo[]; meta: any }>('/routes', { params }).then((r) => r.data),

  getById: (id: string) => api.get<{ data: RouteInfo }>(`/routes/${id}`).then((r) => r.data.data),

  create: (payload: Partial<RouteInfo>) => api.post<{ data: RouteInfo }>('/routes', payload).then((r) => r.data.data),

  update: (id: string, payload: Partial<RouteInfo>) =>
    api.put<{ data: RouteInfo }>(`/routes/${id}`, payload).then((r) => r.data.data),

  remove: (id: string) => api.delete(`/routes/${id}`),
};
