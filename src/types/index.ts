export type UserRole = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  isEmailVerified: boolean;
  createdAt: string;
  isActive?: boolean;
}

export interface Stop {
  name: string;
  arrivalOffsetMinutes: number;
}

export interface RouteInfo {
  _id: string;
  source: string;
  destination: string;
  distanceKm: number;
  durationMinutes: number;
  stops: Stop[];
  isActive: boolean;
  createdAt: string;
}

export type BusType = 'AC Seater' | 'Non-AC Seater' | 'AC Sleeper' | 'Non-AC Sleeper' | 'Semi Sleeper' | 'Luxury';

export interface Bus {
  _id: string;
  busNumber: string;
  busName: string;
  busType: BusType;
  route: RouteInfo;
  departureTime: string;
  arrivalTime: string;
  fare: number;
  totalSeats: number;
  seatLayout: string[];
  amenities: string[];
  images: string[];
  operatingDays: string[];
  isActive: boolean;
  availableSeatsCount?: number;
  createdAt: string;
}

export interface Passenger {
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  seatNumber: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
export type PaymentStatus = 'pending' | 'paid' | 'refunded' | 'failed';

export interface Booking {
  _id: string;
  bookingId: string;
  user: string | User;
  bus: Bus;
  route: RouteInfo;
  travelDate: string;
  seats: string[];
  passengers: Passenger[];
  fareTotal: number;
  discount: number;
  totalAmount: number;
  contactEmail: string;
  contactPhone: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  cancelledAt?: string;
  cancellationReason?: string;
  createdAt: string;
}

export type PaymentMethod = 'card' | 'upi' | 'netbanking' | 'cash';

export interface Payment {
  _id: string;
  booking: Booking;
  amount: number;
  method: PaymentMethod;
  status: 'success' | 'failed' | 'refunded';
  transactionId: string;
  createdAt: string;
}

export interface Paginated<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
}
