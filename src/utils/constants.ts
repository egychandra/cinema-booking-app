export const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL as string;

export const SEAT_PRICE = 35000;

export const STUDIO_NAMES: { [key: number]: string } = {
  1: 'Studio 1 - Premier',
  2: 'Studio 2 - IMAX',
  3: 'Studio 3 - Dolby Atmos',
  4: 'Studio 4 - Regular',
  5: 'Studio 5 - VIP'
};