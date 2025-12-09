import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";

const initialState = {
  items: [], // wishlist items array
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload;

      // Check if already exists
      const exists = state.items.find((item) => item.id === product.id);

      if (exists) {
        toast("Already in Wishlist ❤️");
        return;
      }

      state.items.push(product);
      toast.success("Added to Wishlist ❤️");
    },

    removeFromWishlist: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
      toast.error("Removed from Wishlist ❌");
    },

    clearWishlist: (state) => {
      state.items = [];
      toast("Wishlist cleared!");
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
