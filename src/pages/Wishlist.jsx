// src/pages/Wishlist.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

// ⭐ Redux
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromWishlist,
  clearWishlist,
} from "../redux/slices/wishlistSlice";
import { addToCart } from "../redux/slices/cartSlice";

const Wishlist = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get wishlist from Redux
  const wishlist = useSelector((state) => state.wishlist.items);

  if (wishlist.length === 0) {
    return (
      <div className="w-full py-20 flex flex-col items-center text-center px-6">
        <h2 className="text-2xl font-bold text-gray-800">Your Wishlist is Empty</h2>
        <p className="text-gray-600 mt-2">Save items you love and shop later.</p>

        <button
          onClick={() => navigate("/shop")}
          className="mt-4 bg-gray-800 text-white px-6 py-2 rounded-lg"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="px-6 md:px-16 py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Wishlist ❤️</h1>

        <button
          onClick={() => dispatch(clearWishlist())}
          className="text-red-600 font-semibold underline"
        >
          Clear Wishlist
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {wishlist.map((item) => (
          <div
            key={item.id}
            className="border rounded-2xl p-3 bg-white shadow-sm hover:shadow-md transition"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-40 object-cover rounded-xl"
            />

            <h3 className="mt-3 font-semibold text-gray-800 text-sm sm:text-base line-clamp-2">
              {item.name}
            </h3>

            <p className="text-gray-600 text-sm">₹{item.price}</p>

            <div className="flex flex-col gap-2 mt-3">

              {/* Move to Cart */}
              <button
                onClick={() => {
                  dispatch(addToCart(item));
                  dispatch(removeFromWishlist(item.id));
                }}
                className="w-full bg-gray-800 text-white text-sm py-2 rounded-lg"
              >
                Move to Cart 🛒
              </button>

              {/* Remove */}
              <button
                onClick={() => dispatch(removeFromWishlist(item.id))}
                className="w-full border border-red-500 text-red-600 text-sm py-2 rounded-lg"
              >
                Remove ❌
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
