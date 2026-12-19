import { api } from '../lib/axios';
import { Bus } from '../types';

export interface BusSearchParams {
  source: string;
  destination: string;
  date: string;
  busType?: string;
  minFare?: string;
  maxFare?: string;
  sortBy?: string;
  page?: number;
  limit?: number;
}

export interface SeatAvailability {
  seatLayout: string[];
  bookedSeats: string[];
  availableSeats: string[];
  fare: number;
}

export const busService = {
  search: (params: BusSearchParams) =>
    api.get<{ data: Bus[]; meta: any }>('/buses/search', { params }).then((r) => r.data),

  getById: (id: string) => api.get<{ data: Bus }>(`/buses/${id}`).then((r) => r.data.data),

  getSeatAvailability: (id: string, date: string) =>
    api.get<{ data: SeatAvailability }>(`/buses/${id}/seats`, { params: { date } }).then((r) => r.data.data),

  list: (params?: { page?: number; limit?: number; search?: string; busType?: string }) =>
    api.get<{ data: Bus[]; meta: any }>('/buses', { params }).then((r) => r.data),

  create: (payload: Record<string, unknown>) => api.post<{ data: Bus }>('/buses', payload).then((r) => r.data.data),

  update: (id: string, payload: Record<string, unknown>) =>
    api.put<{ data: Bus }>(`/buses/${id}`, payload).then((r) => r.data.data),

  remove: (id: string) => api.delete(`/buses/${id}`),
};
