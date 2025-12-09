// src/pages/Checkout.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/slices/cartSlice";

const Checkout = () => {
  const cart = useSelector((state) => state.cart.cart);
  const user = useSelector((state) => state.user?.user); // Adjust based on your auth state
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Online Transfer");
  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    city: "",
    state: "",
    pincode: "",
    address: "",
  });
  const [errors, setErrors] = useState({});

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) newErrors.phone = "Phone must be 10 digits";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.pincode.trim()) newErrors.pincode = "Pincode is required";
    else if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = "Pincode must be 6 digits";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = async () => {
    console.log("========== CHECKOUT DEBUG ==========");
    console.log("Redux cart:", cart);
    console.log("Cart length:", cart?.length);
    console.log("Form data:", formData);
    console.log("Form valid?", validateForm());
    console.log("========== END DEBUG ==========");
    
    if (!validateForm()) {
      console.error("Form validation failed");
      return;
    }
    
    if (!cart || cart.length === 0) {
      console.error("Cart is empty!");
      alert("Your cart is empty. Please add items before checkout.");
      return;
    }

    setLoading(true);
    try {
      const orderId = `ORD-${Date.now()}`;
      const cartItems = cart.map(item => ({
        productId: item.id,
        name: item.name,
        quantity: item.qty,
        price: item.price,
      }));

      const orderPayload = {
        orderId,
        amount: totalPrice,
        cartItems,
        userId: user?.id || "guest",
        FirstName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        postCode: formData.pincode,
        paymentMode: paymentMethod,
        status: "Pending",
      };

      const response = await fetch(`http://localhost:8080/api/orders/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(orderPayload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create order");
      }

      // Clear cart after successful order
      dispatch(clearCart());

      alert("Order placed successfully!");
      navigate(`/order-confirmation/${data.orderId}`);
    } catch (error) {
      console.error("Order error:", error);
      console.error("Error details:", {
        message: error.message,
        stack: error.stack,
        response: error.response
      });
      alert(error.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold text-gray-800">Your cart is empty</h2>
        <button
          onClick={() => navigate("/products")}
          className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="px-6 md:px-14 py-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-[2fr,1fr] gap-8 max-w-6xl">
        {/* LEFT — FORM */}
        <div className="bg-white p-8 shadow-md rounded-xl border border-gray-200">
          <h2 className="text-xl font-semibold mb-6">Billing Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleInputChange}
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition ${
                  errors.fullName ? "border-red-500 focus:ring-red-300" : "border-gray-300 focus:ring-black"
                }`}
              />
              {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition ${
                  errors.email ? "border-red-500 focus:ring-red-300" : "border-gray-300 focus:ring-black"
                }`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleInputChange}
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition ${
                  errors.phone ? "border-red-500 focus:ring-red-300" : "border-gray-300 focus:ring-black"
                }`}
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>

            {/* City */}
            <div>
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleInputChange}
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition ${
                  errors.city ? "border-red-500 focus:ring-red-300" : "border-gray-300 focus:ring-black"
                }`}
              />
              {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
            </div>

            {/* State */}
            <div>
              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleInputChange}
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition ${
                  errors.state ? "border-red-500 focus:ring-red-300" : "border-gray-300 focus:ring-black"
                }`}
              />
              {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
            </div>

            {/* Pincode */}
            <div>
              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleInputChange}
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition ${
                  errors.pincode ? "border-red-500 focus:ring-red-300" : "border-gray-300 focus:ring-black"
                }`}
              />
              {errors.pincode && <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>}
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <textarea
                name="address"
                rows="4"
                placeholder="Full Address"
                value={formData.address}
                onChange={handleInputChange}
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition resize-none ${
                  errors.address ? "border-red-500 focus:ring-red-300" : "border-gray-300 focus:ring-black"
                }`}
              ></textarea>
              {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
            </div>
          </div>

          {/* Payment Method */}
          <div className="mt-8 pt-8 border-t">
            <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
            <div className="space-y-3">
              {["Online Transfer", "Cash", "Cheque"].map((method) => (
                <label key={method} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <span className="text-gray-700">{method}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — ORDER SUMMARY */}
        <div className="bg-white p-8 shadow-md rounded-xl border border-gray-200 h-fit sticky top-20">
          <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

          <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between text-gray-700">
                <p>{item.name} × {item.qty}</p>
                <p className="font-medium">₹{(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <hr className="my-4" />

          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className="text-green-600 font-semibold">Free</span>
            </div>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between text-lg font-bold mb-6">
            <p>Total</p>
            <p>₹{totalPrice.toFixed(2)}</p>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Processing..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;