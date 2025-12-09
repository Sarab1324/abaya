import React from "react";
import { Link } from "react-router-dom";

const OrderConfirmation = () => {
  return (
    <div className="flex flex-col items-center text-center py-20 px-6">
      <img
        src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
        className="w-40 mb-6"
        alt="Success"
      />

      <h1 className="text-3xl font-bold mb-3">Order Placed Successfully!</h1>

      <p className="text-gray-600 mb-6">
        Thank you for shopping with Umair Abaya.  
        You will receive a confirmation SMS shortly.
      </p>

      <Link
        to="/"
        className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default OrderConfirmation;
