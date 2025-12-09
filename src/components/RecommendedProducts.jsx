import React, { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-hot-toast";

import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "../redux/slices/wishlistSlice";
import { fetchProducts } from "../redux/slices/productsSlice";

const RecommendedProducts = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ Get products from Redux (same data as Shop.jsx)
  const allProducts = useSelector((state) => state.products?.list || []);
  const cart = useSelector((state) => state.cart?.cart || []);
  const wishlist = useSelector((state) => state.wishlist?.items || []);

  // ✅ Memoize the first 6 products to avoid selector warning
  const products = useMemo(() => allProducts.slice(0, 6), [allProducts]);

  // ✅ Fetch products when component mounts
  useEffect(() => {
    if (allProducts.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, allProducts.length]);

  const isInCart = (id) => cart.some((i) => i.id === id);
  const getQty = (id) => cart.find((i) => i.id === id)?.qty || 0;
  const isWishlisted = (id) => wishlist.some((i) => i.id === id);

  // ✅ Show first 6 products
  const recommendedProducts = products.slice(0, 6);

  // Show loading state while products load
  if (recommendedProducts.length === 0) {
    return (
      <div className="w-full py-8 px-4 sm:px-10 bg-gray-50">
        <h2 className="text-2xl md:text-3xl font-bold text-[#0b1b3f] mb-6">
          Recommended for you
        </h2>
        <div className="text-center py-8">
          <p className="text-gray-500">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-8 overflow-hidden px-4 sm:px-10 bg-gray-50">
      <h2 className="text-2xl md:text-3xl font-bold text-[#0b1b3f] mb-6">
        Recommended for you
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-7">
        {recommendedProducts.map((item) => {
          const qty = getQty(item.id);
          // ✅ Use 'image' field (full URL)
          const imageUrl = item.image || "https://via.placeholder.com/300x300?text=No+Image";

          return (
            <div
              key={item.id}
              className="relative border rounded-2xl p-3 shadow-sm hover:shadow-md bg-white transition cursor-pointer"
              onClick={() => navigate(`/product/${item.id}`)}
            >
              {/* ❤️ Wishlist */}
              <button
                className="absolute right-3 top-3 bg-white rounded-full p-1 shadow-md z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  isWishlisted(item.id)
                    ? dispatch(removeFromWishlist(item.id))
                    : dispatch(addToWishlist(item));
                }}
              >
                {isWishlisted(item.id)
                  ? <FaHeart className="text-red-500 text-lg" />
                  : <FiHeart className="text-gray-700 text-lg" />}
              </button>

              {/* Image */}
              <div className="w-full h-36 md:h-40 overflow-hidden rounded-xl bg-gray-200">
                <img
                  src={imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/300x300?text=No+Image";
                  }}
                />
              </div>

              {/* Name */}
              <h3 className="mt-2 font-semibold text-gray-700 line-clamp-2">
                {item.name}
              </h3>

              {/* Category + Size */}
              <div className="flex justify-between items-center mt-2 text-sm text-gray-700">
                <span>{item.category_name || "N/A"}</span>

                <select
                  className="border rounded px-1 py-0.5 text-xs"
                  onClick={(e) => e.stopPropagation()}
                >
                  {item.sizes?.map((size) => (
                    <option key={size}>{size}</option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <p className="text-lg font-bold text-gray-700 mt-2">
                ₹{item.price}
              </p>

              {/* Add to Cart */}
              <div className="mt-3">
                {!isInCart(item.id) ? (
                  <button
                    className="w-full bg-gray-700 text-white py-2 rounded-xl hover:bg-gray-800"
                    onClick={(e) => {
                      e.stopPropagation();
                      dispatch(addToCart(item));
                      toast.success("Added to Cart");
                    }}
                  >
                    Add To Cart 🛒
                  </button>
                ) : (
                  <div className="flex items-center justify-between bg-gray-100 rounded-xl py-2 px-3">
                    <span className="text-sm font-semibold">
                      Qty: {qty}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* View More */}
      <div className="w-full flex justify-end mt-6">
        <button
          className="text-gray-700 font-semibold hover:underline text-lg"
          onClick={() => navigate("/shop")}
        >
          View More →
        </button>
      </div>
    </div>
  );
};

export default RecommendedProducts;