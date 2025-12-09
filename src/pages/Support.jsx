import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaComments,
  FaHeadset,
  FaClock,
  FaQuestionCircle,
  FaUserShield,
} from "react-icons/fa";

const Support = () => {
  return (
    <div className="px-6 md:px-10 py-10 bg-gray-50">
      
      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold text-gray-900">Customer Support</h1>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          We're here to help you 24/7. Whether you have questions about your order, 
          need assistance with a product, or want general guidance—our team is always available.
        </p>
      </div>

      {/* Support Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-14">
        
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <FaEnvelope className="text-4xl text-blue-600 mb-3" />
          <h3 className="text-xl font-semibold mb-2">Email Us</h3>
          <p className="text-gray-600">Get detailed assistance anytime.</p>
          <p className="mt-2 font-semibold text-gray-800">support@example.com</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <FaPhoneAlt className="text-4xl text-green-600 mb-3" />
          <h3 className="text-xl font-semibold mb-2">Call Us</h3>
          <p className="text-gray-600">Speak with our support executive.</p>
          <p className="mt-2 font-semibold text-gray-800">+91 9876543210</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <FaComments className="text-4xl text-purple-600 mb-3" />
          <h3 className="text-xl font-semibold mb-2">Live Chat</h3>
          <p className="text-gray-600">Instant support on our website.</p>
          <p className="mt-2 font-semibold text-gray-800">Chat Now (24/7)</p>
        </div>

      </div>

      {/* Operating Hours */}
      <div className="bg-white p-8 rounded-xl shadow mb-14">
        <div className="flex items-center gap-3 mb-4">
          <FaClock className="text-3xl text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-800">Our Working Hours</h2>
        </div>
        <p className="text-gray-700 mb-2">📅 <strong>Monday – Sunday:</strong> 24/7 Support Available</p>
        <p className="text-gray-700">
          Response time may vary during festivals or peak sale days, but we always aim to reply as fast as possible.
        </p>
      </div>

      {/* How to Get Support Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl p-8 shadow mb-14">
        <h2 className="text-2xl font-bold mb-4">How to Get Support?</h2>

        <ol className="list-decimal ml-6 space-y-3">
          <li>Visit our “Customer Care” section from the website footer.</li>
          <li>Select the type of support you need (returns, shipping, or technical help).</li>
          <li>Submit your query using the contact form or start a live chat.</li>
          <li>Our team will respond within 15–30 minutes (typically faster).</li>
        </ol>

        <p className="mt-4 text-sm opacity-90">
          For urgent order-related help, calling us is the fastest way.
        </p>
      </div>


      {/* Emergency Support */}
      <div className="bg-white p-8 rounded-xl shadow mb-14 border-l-4 border-red-500">
        <div className="flex items-center gap-3 mb-3">
          <FaUserShield className="text-red-600 text-3xl" />
          <h3 className="text-2xl font-bold text-gray-900">Emergency Support</h3>
        </div>
        <p className="text-gray-700">
          For urgent issues such as wrong delivery, missing items, or payment deduction problems,
          please contact our Emergency Helpdesk immediately.
        </p>

        <p className="mt-3 font-semibold text-red-600">📞 +91 90000 11111 (Priority Line)</p>
      </div>

      {/* CTA */}
      <div className="text-center">
        <a
          href="/contact"
          className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
        >
          Contact Support Team
        </a>
      </div>
    </div>
  );
};

export default Support;
