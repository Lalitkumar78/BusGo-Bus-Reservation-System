import { api } from '../lib/axios';

export interface DashboardStats {
  totalUsers: number;
  totalBuses: number;
  totalBookings: number;
  todaysBookings: number;
  totalRevenue: number;
  monthlyRevenue: number;
}

export interface RevenuePoint {
  _id: string;
  revenue: number;
  count: number;
}

export interface BookingStatusPoint {
  _id: string;
  count: number;
}

export interface PopularRoutePoint {
  _id: { source: string; destination: string };
  bookings: number;
  revenue: number;
}

export const adminService = {
  getStats: () => api.get<{ data: DashboardStats }>('/admin/stats').then((r) => r.data.data),
  getRevenueChart: () => api.get<{ data: RevenuePoint[] }>('/admin/charts/revenue').then((r) => r.data.data),
  getBookingsChart: () => api.get<{ data: BookingStatusPoint[] }>('/admin/charts/bookings').then((r) => r.data.data),
  getPopularRoutes: () =>
    api.get<{ data: PopularRoutePoint[] }>('/admin/charts/popular-routes').then((r) => r.data.data),
};
