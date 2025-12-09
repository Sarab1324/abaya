
// src/pages/Cart.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeItem } from "../redux/slices/cartSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.cart);

  if (cart.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold text-gray-800">Your Cart is Empty</h2>
        <p className="text-gray-500 mt-2">Add items to your cart to continue shopping.</p>
        <Link
          to="/products"
          className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="px-6 md:px-16 py-10">
      <h1 className="text-3xl font-bold mb-6">Your Shopping Cart</h1>

      <div className="grid md:grid-cols-[2fr,1fr] gap-8">
        {/* Cart Items */}
        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 items-center bg-white p-4 rounded-xl shadow-sm border border-gray-200"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-28 object-cover rounded-md"
              />

              <div className="flex-1">
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-gray-600 font-medium">₹{item.price.toFixed(2)}</p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() => dispatch(decreaseQty(item.id))}
                    className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 transition font-semibold"
                  >
                    −
                  </button>
                  <span className="text-lg font-semibold w-8 text-center">{item.qty}</span>
                  <button
                    onClick={() => dispatch(increaseQty(item.id))}
                    className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 transition font-semibold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Item Total & Remove */}
              <div className="text-right">
                <p className="font-semibold text-lg mb-3">₹{(item.price * item.qty).toFixed(2)}</p>
                <button
                  onClick={() => dispatch(removeItem(item.id))}
                  className="text-red-500 font-semibold hover:text-red-700 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 h-fit sticky top-20">
          <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-gray-700">
              <span>Subtotal</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Shipping</span>
              <span className="text-green-600 font-semibold">Free</span>
            </div>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between text-lg font-bold mb-6">
            <span>Total</span>
            <span>₹{totalPrice.toFixed(2)}</span>
          </div>

          <Link
            to="/checkout"
            className="block bg-black text-white text-center py-3 rounded-md hover:bg-gray-800 transition font-semibold"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
