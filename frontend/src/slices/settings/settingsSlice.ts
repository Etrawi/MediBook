import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import type { SiteSettings } from "../../types/settings";

interface SettingsState {
  data: SiteSettings | null;
  loading: boolean;
  error: string | null;
}

const initialState: SettingsState = { data: null, loading: false, error: null };

export const fetchSettings = createAsyncThunk(
  "settings/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get<SiteSettings>("/api/settings");
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSettings.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default settingsSlice.reducer;
