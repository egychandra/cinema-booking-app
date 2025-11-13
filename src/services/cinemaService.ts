import { api } from './api';
import { Studio, Seat } from '../types';

export const cinemaService = {
  getStudios: async (): Promise<Studio[]> => {
    const response = await api.get('/cinema/studios');
    return response.data;
  },

  getStudioSeats: async (studioId: number): Promise<Seat[]> => {
    const response = await api.get(`/cinema/studios/${studioId}/seats`);
    return response.data;
  },
};