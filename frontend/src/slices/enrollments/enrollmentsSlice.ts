import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import type { EnrollmentItem } from "../../types/doctor";

interface EnrollmentsState {
  items: EnrollmentItem[];
  loading: boolean;
  error: string | null;
}

const initialState: EnrollmentsState = { items: [], loading: false, error: null };

export const fetchMyDoctors = createAsyncThunk(
  "enrollments/fetchMy",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get<EnrollmentItem[]>("/api/payments/my-doctors");
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const checkEnrollment = createAsyncThunk(
  "enrollments/check",
  async (doctorId: string, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get<{ enrolled: boolean }>(
        `/api/payments/check/${doctorId}`,
      );
      return { doctorId, enrolled: data.enrolled };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const createCheckout = createAsyncThunk(
  "enrollments/checkout",
  async (doctorId: string, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post<{ url: string; free?: boolean }>(
        "/api/payments/checkout",
        { doctorId },
      );
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const verifyCheckout = createAsyncThunk(
  "enrollments/verify",
  async (sessionId: string, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post<{ enrolled: boolean; doctorId: string }>(
        "/api/payments/verify",
        { sessionId },
      );
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

const enrollmentsSlice = createSlice({
  name: "enrollments",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyDoctors.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyDoctors.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchMyDoctors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default enrollmentsSlice.reducer;
