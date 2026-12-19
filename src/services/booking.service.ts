import { api } from '../lib/axios';
import { Booking, Passenger } from '../types';

export interface CreateBookingPayload {
  bus: string;
  travelDate: string;
  seats: string[];
  passengers: Passenger[];
  contactEmail: string;
  contactPhone: string;
  couponCode?: string;
}

export const bookingService = {
  create: (payload: CreateBookingPayload) =>
    api.post<{ data: Booking }>('/bookings', payload).then((r) => r.data.data),

  myBookings: () => api.get<{ data: Booking[] }>('/bookings/my').then((r) => r.data.data),

  getById: (id: string) => api.get<{ data: Booking }>(`/bookings/${id}`).then((r) => r.data.data),

  cancel: (id: string, reason?: string) =>
    api.patch<{ data: Booking }>(`/bookings/${id}/cancel`, { reason }).then((r) => r.data.data),

  downloadTicket: async (id: string) => {
    const response = await api.get(`/bookings/${id}/ticket`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `ticket-${id}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  },

  listAll: (params?: { page?: number; limit?: number; status?: string }) =>
    api.get<{ data: Booking[]; meta: any }>('/bookings', { params }).then((r) => r.data),
};
