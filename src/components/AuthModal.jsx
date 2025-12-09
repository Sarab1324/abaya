import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import { toast } from "react-hot-toast";
import api from "../api/axios";

// Redux imports
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";

const AuthModal = ({ closeModal }) => {
  const dispatch = useDispatch();

  const [mode, setMode] = useState("signin"); // signin | signup
  const [loginType, setLoginType] = useState("email"); // email | phone
  const [loading, setLoading] = useState(false); // ✅ Loading state

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
  });

  // ✅ Validation errors
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // ✅ Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  // ✅ Validation function
  const validateForm = () => {
    const newErrors = {};

    if (mode === "signup") {
      if (!form.name.trim()) newErrors.name = "Name is required";
      if (!form.email.trim()) newErrors.email = "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        newErrors.email = "Invalid email format";
      }
      if (!form.phone.trim()) newErrors.phone = "Phone number is required";
      if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ""))) {
        newErrors.phone = "Phone must be 10 digits";
      }
      if (form.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      }
    }

    if (mode === "signin") {
      if (loginType === "email" && !form.email.trim()) {
        newErrors.email = "Email is required";
      }
      if (loginType === "phone" && !form.phone.trim()) {
        newErrors.phone = "Phone number is required";
      }
      if (!form.password.trim()) newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    // ✅ Validate before submitting
    if (!validateForm()) return;

    setLoading(true);

    try {
      //  SIGN UP ---------------------------------------------------------
      if (mode === "signup") {
        const res = await api.post("/auth/register", {
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          password: form.password,
        });

        // ✅ Use toast instead of alert
        toast.success(res.data.message || "Account created successfully!");
        
        // ✅ Reset form and switch mode
        setForm({ name: "", email: "", phone: "", address: "", password: "" });
        setMode("signin");
        return;
      }

      //  SIGN IN ---------------------------------------------------------
      if (mode === "signin") {
        const payload = {
          login: loginType === "email" ? form.email : form.phone,
          password: form.password,
        };

        const res = await api.post("/auth/login", payload);

        // ✅ Save token
        localStorage.setItem("token", res.data.token);

        // ✅ Save user in Redux
        dispatch(
          loginSuccess({
            user: res.data.user,
            token: res.data.token,
          })
        );

        toast.success("Login successful!");
        closeModal();
      }
    } catch (err) {
      console.error("Auth error:", err);
      const message = err.response?.data?.message || "Something went wrong";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  // ✅ Reset form when switching modes
  const switchMode = (newMode) => {
    setMode(newMode);
    setForm({ name: "", email: "", phone: "", address: "", password: "" });
    setErrors({});
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.85 }}
        className="bg-white rounded-2xl shadow-lg w-full max-w-md overflow-hidden"
      >
        {/* HEADER */}
        <div className="bg-green-600 text-white text-center py-5 relative">
          <h2 className="text-2xl font-semibold">
            {mode === "signin" ? "Welcome Back" : "Create Account"}
          </h2>
          <p className="text-sm opacity-90">
            {mode === "signin"
              ? "Sign in to access your account"
              : "Register to get started"}
          </p>

          <button
            onClick={closeModal}
            className="absolute top-4 right-4 hover:bg-green-700 rounded-full p-1 transition"
            aria-label="Close modal"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6">
          {/* LOGIN SWITCH */}
          {mode === "signin" && (
            <div className="flex items-center gap-6 mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={loginType === "email"}
                  onChange={() => setLoginType("email")}
                  aria-label="Login with email"
                />
                Email
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={loginType === "phone"}
                  onChange={() => setLoginType("phone")}
                  aria-label="Login with phone"
                />
                Phone Number
              </label>
            </div>
          )}

          <div className="space-y-4">
            {/* SIGN IN — EMAIL */}
            {mode === "signin" && loginType === "email" && (
              <>
                <div>
                  <input
                    className={`w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                      errors.email ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="Email address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    onKeyPress={handleKeyPress}
                    disabled={loading}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>
                <div>
                  <input
                    className={`w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                      errors.password ? "border-red-500" : "border-gray-300"
                    }`}
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    onKeyPress={handleKeyPress}
                    disabled={loading}
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                  )}
                </div>
              </>
            )}

            {/* SIGN IN — PHONE */}
            {mode === "signin" && loginType === "phone" && (
              <>
                <div>
                  <input
                    className={`w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                      errors.phone ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="Phone number"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    onKeyPress={handleKeyPress}
                    disabled={loading}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <input
                    className={`w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                      errors.password ? "border-red-500" : "border-gray-300"
                    }`}
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    onKeyPress={handleKeyPress}
                    disabled={loading}
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                  )}
                </div>
              </>
            )}

            {/* SIGN UP */}
            {mode === "signup" && (
              <>
                <div>
                  <input
                    className={`w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="Full Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <input
                    className={`w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                      errors.email ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="Email address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <input
                    className={`w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                      errors.phone ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="Mobile Number"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <input
                    className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Address (Optional)"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </div>

                <div>
                  <input
                    className={`w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                      errors.password ? "border-red-500" : "border-gray-300"
                    }`}
                    type="password"
                    placeholder="Create Password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                  )}
                </div>
              </>
            )}

            {/* SUBMIT */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold text-white transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {loading
                ? mode === "signin"
                  ? "Signing in..."
                  : "Creating account..."
                : mode === "signin"
                ? "Sign In"
                : "Sign Up"}
            </button>

            {/* SWITCH MODE */}
            <p className="text-center text-gray-700">
              {mode === "signin" ? (
                <>
                  Don't have an account?{" "}
                  <span
                    onClick={() => switchMode("signup")}
                    className="text-green-700 font-semibold cursor-pointer hover:underline"
                  >
                    Sign up
                  </span>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <span
                    onClick={() => switchMode("signin")}
                    className="text-green-700 font-semibold cursor-pointer hover:underline"
                  >
                    Sign in
                  </span>
                </>
              )}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthModal;