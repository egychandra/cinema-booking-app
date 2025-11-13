import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import cinemaReducer from './slices/cinemaSlice';
import bookingReducer from './slices/bookingSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cinema: cinemaReducer,
    booking: bookingReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;