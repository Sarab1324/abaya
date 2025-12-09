import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaPinterest,
  FaTwitter,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#e8ecf9] text-gray-800 pt-8 pb-5 px-6 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* LEFT SECTION */}
        <div>
          <img src="/logo.png" alt="Umair Abaya" className="w-40 mb-4" />

          <div className="flex items-start gap-3 mb-3">
            <FaMapMarkerAlt className="text-green-600 text-xl" />
            <p className="text-sm leading-6">
              3rd Floor, 2170, Matia Mahal
              <br />
              Kalyan Pura, Main Bazar
              <br />
              Delhi-110006 <br />
              <span className="font-semibold">GSTIN:</span> 07AMVPU7646P1ZM
            </p>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <FaPhoneAlt className="text-green-600 text-xl" />
            <p className="text-sm">
              +91 93682 98145
            </p>
          </div>

          <div className="flex items-center gap-3">
            <FaEnvelope className="text-green-600 text-xl" />
            <p className="text-sm">contact@umairabaya.com</p>
          </div>
        </div>

        {/* EXPLORE */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li>Full black</li>
            <li>New fashion</li>
            <li>Classic black</li>
            <li>New fashion</li>
            <li>Classic black</li>
          </ul>
        </div>

        {/* CUSTOMER CARE */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Customer Care</h3>
          <ul className="space-y-2 text-sm text-gray-800">
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/shipping-policy">Shipping Policy</Link>
            </li>
            <li>
              <Link to="/return-policy">Return & Refund Policy</Link>
            </li>
            <li>
              <Link to="/faq">FAQ</Link>
            </li>
            <li>
              <Link to="/support">Support</Link>
            </li>
          </ul>
        </div>

        {/* SUBSCRIBE */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Stay Updated</h3>
          <p className="text-sm mb-3">
            Subscribe for exclusive designs and offers.
          </p>

          <div className="flex bg-white rounded-md overflow-hidden">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 p-3 text-sm outline-none"
            />
            <button className="bg-green-700 px-4 text-white">→</button>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold text-sm mb-3">Follow Us</h4>
            <div className="flex gap-4 text-xl text-gray-700">
              <FaFacebookF />
              <FaInstagram />
              <FaPinterest />
              <FaTwitter />
            </div>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-sm mt-10 border-t pt-5">
        © 2025 Umair Abaya. Crafted with care in Delhi.
      </div>
    </footer>
  );
};

export default Footer;
