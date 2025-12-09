import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

// 👉 MUST BE EXPORTED
export const fetchSubcategories = createAsyncThunk(
  "subcategories/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/api/mysql/subcategories");
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.error || "Failed to load subcategories"
      );
    }
  }
);

const subcategoriesSlice = createSlice({
  name: "subcategories",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchSubcategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchSubcategories.fulfilled, (state, action) => {
        state.loading = false;

        // FORMAT SQL → frontend format
        state.list = action.payload.map((s) => ({
          id: s.id,
          name: s.name || s.subcategory_name,
          category_id: s.category_id || s.categoryId,
        }));
      })

      .addCase(fetchSubcategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// 👉 MUST BE EXPORTED
export default subcategoriesSlice.reducer;
