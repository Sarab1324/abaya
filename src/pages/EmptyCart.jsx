import React from "react";
import { Link } from "react-router-dom";

const EmptyCart = () => {
  return (
    <div className="flex flex-col items-center text-center px-6 py-20">
      <img
        src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
        className="w-40 mb-6 opacity-80"
        alt="Empty Cart"
      />

      <h1 className="text-3xl font-bold mb-3">Your Cart is Empty</h1>
      <p className="text-gray-600 mb-6">
        Looks like you haven't added anything yet.
      </p>

      <Link
        to="/shop"
        className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default EmptyCart;
