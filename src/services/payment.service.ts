import { api } from '../lib/axios';
import { Booking, Payment, PaymentMethod } from '../types';

export interface ProcessPaymentPayload {
  bookingId: string;
  method: PaymentMethod;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
  upiId?: string;
}

export const paymentService = {
  process: (payload: ProcessPaymentPayload) =>
    api.post<{ data: { payment: Payment; booking: Booking } }>('/payments', payload).then((r) => r.data.data),

  myPayments: () => api.get<{ data: Payment[] }>('/payments/my').then((r) => r.data.data),

  listAll: (params?: { page?: number; limit?: number }) =>
    api.get<{ data: Payment[]; meta: any }>('/payments', { params }).then((r) => r.data),

  refund: (bookingId: string) => api.post(`/payments/${bookingId}/refund`),
};
