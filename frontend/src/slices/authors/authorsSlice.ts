import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import type { Author } from "../../types/doctor";

interface AuthorsState {
  items: Author[];
  loading: boolean;
  error: string | null;
}

const initialState: AuthorsState = { items: [], loading: false, error: null };

export const fetchAuthors = createAsyncThunk(
  "authors/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get<Author[]>("/api/authors");
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

const authorsSlice = createSlice({
  name: "authors",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAuthors.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAuthors.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchAuthors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default authorsSlice.reducer;
