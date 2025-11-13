export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
}

export interface Studio {
  id: number;
  name: string;
  total_seats: number;
}

export interface Seat {
  id: number;
  studio_id: number;
  seat_number: string;
  is_available: boolean;
}

export interface Booking {
  id: number;
  booking_code: string;
  user_id?: number;
  user_name: string;
  user_email: string;
  studio_id: number;
  seat_ids: number[];
  qr_code: string;
  booking_type: 'online' | 'offline';
  status: 'active' | 'used';
  created_at: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface CinemaState {
  studios: Studio[];
  seats: Seat[];
  selectedStudio: Studio | null;
  isLoading: boolean;
  error: string | null;
}

export interface BookingState {
  bookings: Booking[];
  currentBooking: Booking | null;
  isLoading: boolean;
  error: string | null;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface CreateBookingData {
  studioId: number;
  seatIds: number[];
}