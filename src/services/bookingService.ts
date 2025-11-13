import { api } from './api';
import { Booking, CreateBookingData } from '../types';

export interface OfflineBookingData {
  studioId: number;
  seatIds: number[];
  customerName: string;
  customerEmail: string;
}

export const bookingService = {
  createOnlineBooking: async (data: CreateBookingData): Promise<Booking> => {
    const response = await api.post('/booking/online', data);
    return response.data;
  },

  createOfflineBooking: async (data: OfflineBookingData): Promise<Booking> => {
    const response = await api.post('/booking/offline', data);
    return response.data;
  },

  validateQRCode: async (bookingCode: string): Promise<{ valid: boolean; booking?: Booking }> => {
    const response = await api.post('/booking/validate', { bookingCode });
    return response.data;
  },

  getMyBookings: async (): Promise<Booking[]> => {
    const response = await api.get('/booking/my-bookings');
    return response.data;
  },
};