// src/components/Navbar.jsx
import React, { useState, useMemo, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX, FiChevronDown, FiSearch } from "react-icons/fi";
import { HiOutlinePhone } from "react-icons/hi";
import { FaRegUser, FaShoppingCart } from "react-icons/fa";
import { demoProducts } from "../data/productsData";
import AuthModal from "./AuthModal";
import api from "../api/axios";

// Redux
import { useDispatch, useSelector } from "react-redux";
import { loginSuccess } from "../redux/authSlice";
import { logout } from "../redux/authSlice";

const getCategoriesFrom = (products) => {
  const counts = {};
  products.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });

  return [
    { name: "All Products", count: products.length, path: "/products" },
    ...Object.keys(counts).map((k) => ({
      name: k,
      count: counts[k],
      path: `/category/${encodeURIComponent(k.toLowerCase())}`,
    })),
  ];
};

const Navbar = () => {
  const dispatch = useDispatch();

  // 🔥 Redux Auth + Cart
  const user = useSelector((state) => state.auth.user);
  const cart = useSelector((state) => state.cart.cart);

  const [openCategories, setOpenCategories] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const categories = useMemo(() => getCategoriesFrom(demoProducts), []);
  const handleLogout = () => {
    dispatch(logout());
  };

  // Auto-load user if token exists
  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await api.get("/auth/me");
        dispatch(
          loginSuccess({
            user: res.data.user,
            token: localStorage.getItem("token"),
          })
        );
      } catch (err) {
        console.log("auth/me failed", err);
      }
    };

    loadUser();
  }, []);

  return (
    <div className="w-full shadow-md bg-[#f6fff7] border-b border-gray-200">
      {/* TOP NAVBAR */}
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="Umair Abaya" className="w-32 md:w-44" />
        </Link>

        {/* DESKTOP SEARCH */}
        <form className="hidden md:flex items-center border border-gray-300 rounded-md px-4 py-2 w-[450px] bg-white">
          <input
            type="text"
            placeholder="Search for a product or brand"
            className="flex-1 outline-none"
          />
          <button type="submit">
            <FiSearch size={20} className="text-green-700" />
          </button>
        </form>

        {/* MOBILE SEARCH ICON */}
        <button
          className="md:hidden"
          onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
        >
          <FiSearch size={20} className="text-green-700" />
        </button>

        {/* CONTACT + ACCOUNT + CART */}
        <div className="flex items-center gap-4 md:gap-6">
          {/* PHONE */}
          <a
            href="tel:+919368298145"
            className="hidden md:flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md font-medium"
          >
            <HiOutlinePhone size={24} /> +919368298145
          </a>

          <a href="tel:+919368298145" className="md:hidden text-green-700">
            <HiOutlinePhone size={20} />
          </a>

          {/* ACCOUNT */}
          {/* USER LOGGED IN */}
          {user ? (
            <div className="hidden md:flex items-center gap-3 text-gray-700 font-medium">
              <FaRegUser size={20} />

              {/* Show full name or fallback */}
              <span>{user?.name || "User"}</span>

              <button
                onClick={handleLogout}
                className="ml-3 text-red-600 text-sm font-semibold"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAuthModal(true)}
              className="hidden md:flex items-center gap-2 text-gray-700 font-medium"
            >
              <FaRegUser size={20} />
              Account
            </button>
          )}

          {/* CART ICON — 🔥 DYNAMIC COUNT */}
          <Link to="/cart" className="relative flex items-center text-gray-700">
            <FaShoppingCart size={20} />

            <span
              className="absolute -top-2 -right-2 bg-green-600 text-white w-5 h-5 
              flex items-center justify-center rounded-full text-xs"
            >
              {cart.reduce((total, item) => total + item.qty, 0)}
            </span>
          </Link>
        </div>
      </div>

      {/* MOBILE SEARCH */}
      {mobileSearchOpen && (
        <div className="md:hidden px-4 pb-4">
          <form className="flex items-center border border-gray-300 rounded-md px-4 py-2 bg-white">
            <input
              type="text"
              placeholder="Search for a product or brand"
              className="flex-1 outline-none"
            />
            <button type="submit">
              <FiSearch size={20} className="text-green-700" />
            </button>
          </form>
        </div>
      )}

      {/* CATEGORIES + LOWER NAV — unchanged (keep your existing code) */}

      {/* AUTH MODAL */}
      {showAuthModal && (
        <AuthModal closeModal={() => setShowAuthModal(false)} />
      )}
    </div>
  );
};

export default Navbar;
