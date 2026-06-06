import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import type { Doctor } from "../../types/doctor";

interface DoctorsState {
  items: Doctor[];
  selected: Doctor | null;
  loading: boolean;
  error: string | null;
}

const initialState: DoctorsState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
};

export const fetchDoctors = createAsyncThunk(
  "doctors/fetchAll",
  async (params: { published?: boolean; all?: boolean; mine?: boolean } = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams();
      if (params.published) query.set("published", "true");
      if (params.all) query.set("all", "true");
      if (params.mine) query.set("mine", "true");
      const { data } = await apiClient.get<Doctor[]>(`/api/doctors?${query}`);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchDoctorById = createAsyncThunk(
  "doctors/fetchById",
  async (id: string, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get<Doctor>(`/api/doctors/${id}`);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const setDoctorPublished = createAsyncThunk(
  "doctors/setPublished",
  async (
    { id, isPublished }: { id: string; isPublished: boolean },
    { rejectWithValue },
  ) => {
    try {
      const { data } = await apiClient.patch<Doctor>(`/api/doctors/${id}/publish`, {
        isPublished,
      });
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const deleteDoctor = createAsyncThunk(
  "doctors/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      await apiClient.delete(`/api/doctors/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

const doctorsSlice = createSlice({
  name: "doctors",
  initialState,
  reducers: {
    clearSelected(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDoctors.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchDoctorById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchDoctorById.fulfilled, (state, action) => {
        state.selected = action.payload;
      })
      .addCase(deleteDoctor.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c._id !== action.payload);
      })
      .addCase(setDoctorPublished.fulfilled, (state, action) => {
        const idx = state.items.findIndex((c) => c._id === action.payload._id);
        if (idx >= 0) state.items[idx] = action.payload;
        if (state.selected?._id === action.payload._id) {
          state.selected = action.payload;
        }
      });
  },
});

export const { clearSelected } = doctorsSlice.actions;
export default doctorsSlice.reducer;