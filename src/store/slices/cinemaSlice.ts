import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { CinemaState } from '../../types';
import { cinemaService } from '../../services/cinemaService';

const initialState: CinemaState = {
  studios: [],
  seats: [],
  selectedStudio: null,
  isLoading: false,
  error: null,
};

export const getStudios = createAsyncThunk(
  'cinema/getStudios',
  async (_, { rejectWithValue }) => {
    try {
      const response = await cinemaService.getStudios();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch studios');
    }
  }
);

export const getStudioSeats = createAsyncThunk(
  'cinema/getStudioSeats',
  async (studioId: number, { rejectWithValue }) => {
    try {
      const response = await cinemaService.getStudioSeats(studioId);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch seats');
    }
  }
);

const cinemaSlice = createSlice({
  name: 'cinema',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Studios
      .addCase(getStudios.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getStudios.fulfilled, (state, action) => {
        state.isLoading = false;
        state.studios = action.payload;
      })
      .addCase(getStudios.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Get Studio Seats
      .addCase(getStudioSeats.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getStudioSeats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.seats = action.payload;
      })
      .addCase(getStudioSeats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError } = cinemaSlice.actions;
export default cinemaSlice.reducer;