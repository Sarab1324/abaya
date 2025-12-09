import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";

import categoriesReducer from "./slices/categoriesSlice";
import subcategoriesReducer from "./slices/subcategoriesSlice";
import authReducer from "./authSlice";
import productsReducer from "./slices/productsSlice";

export const store = configureStore({
  reducer: {
    categories: categoriesReducer,
    subcategories: subcategoriesReducer,
    products: productsReducer,
    auth: authReducer,
    cart: cartReducer
  },
});
