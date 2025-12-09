// src/redux/slices/productsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async () => {
    try {
      console.log("🔍 Redux: Fetching products...");
      
      const res = await fetch("http://localhost:8080/api/mysql/products", {
        method: 'GET',
        cache: 'no-store'
      });
      
      // Check if response is ok
      if (!res.ok) {
        throw new Error(`API returned ${res.status}`);
      }
      
      const data = await res.json();
      
      // Check if data is an array
      if (!Array.isArray(data)) {
        console.error("❌ API response is not an array:", data);
        throw new Error("Invalid API response format");
      }
      
      console.log("✅ Redux: Raw API response:", data[0]);

      const transformed = data.map((p) => {
        // ✅ Keep images as array, also create image for backward compatibility
        const images = Array.isArray(p.images) ? p.images : [];
        const imageUrl = images.length > 0 
          ? (images[0].startsWith('http') ? images[0] : `http://localhost:8080${images[0]}`)
          : "https://via.placeholder.com/300x300?text=No+Image";

        return {
          id: p.id,
          name: p.name,
          price: Number(p.price),
          desc: p.description || "",
          category_name: p.category_name || "",
          subcategory_name: p.subcategory_name || "",
          category_id: p.category_id,
          subcategory_id: p.subcategory_id,
          sizes: p.sizes || [],
          images: images,
          image: imageUrl,
          createdAt: p.createdAt || new Date().toISOString(),
        };
      });

      console.log("✅ Redux: Transformed products count:", transformed.length);
      return transformed;
      
    } catch (error) {
      console.error("❌ Redux: Error fetching products:", error.message);
      throw error;
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
        state.error = null;
        console.log("✅ Redux State: Products loaded, count:", state.list.length);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load products";
        state.list = []; // Clear list on error
        console.error("❌ Redux State: Error:", action.error.message);
        
        // Log error details
        console.error("Full error:", action.error);
      });
  },
});

export default productsSlice.reducer;