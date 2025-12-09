import React from "react";
import { motion } from "framer-motion";
import { FiTruck, FiMapPin, FiClock, FiShield, FiMail } from "react-icons/fi";

const ShippingPolicy = () => {
  return (
    <div className="px-6 md:px-10 py-10 bg-gray-50">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Shipping Policy
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We ensure fast, safe, and reliable delivery across all regions.
          Below you will find complete details about our shipping process,
          estimated delivery times, and more.
        </p>
      </motion.div>

      {/* Info Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white p-7 rounded-xl shadow-md border"
        >
          <FiTruck className="text-4xl mb-4 text-black" />
          <h3 className="font-bold text-xl mb-2">Fast Delivery</h3>
          <p className="text-gray-600">
            Orders are processed within 1–2 business days to ensure quick dispatch.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white p-7 rounded-xl shadow-md border"
        >
          <FiMapPin className="text-4xl mb-4 text-black" />
          <h3 className="font-bold text-xl mb-2">Worldwide Shipping</h3>
          <p className="text-gray-600">
            We deliver both domestically and internationally with trusted courier partners.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white p-7 rounded-xl shadow-md border"
        >
          <FiClock className="text-4xl mb-4 text-black" />
          <h3 className="font-bold text-xl mb-2">Real-Time Tracking</h3>
          <p className="text-gray-600">
            Once shipped, a tracking ID is shared via SMS/Email for live updates.
          </p>
        </motion.div>
      </div>

      {/* Delivery Time Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white p-8 rounded-xl shadow-md border mb-12"
      >
        <h2 className="text-2xl font-bold mb-4">Delivery Time Estimates</h2>

        <div className="space-y-4 text-gray-700">
          <div className="flex items-start gap-3">
            <span className="font-semibold min-w-[160px]">Standard Delivery:</span>
            <p>4–7 business days (Major Cities), 5–10 days for remote locations.</p>
          </div>

          <div className="flex items-start gap-3">
            <span className="font-semibold min-w-[160px]">Express Delivery:</span>
            <p>1–3 business days (Available in selected cities only).</p>
          </div>

          <div className="flex items-start gap-3">
            <span className="font-semibold min-w-[160px]">International Shipping:</span>
            <p>7–15 business days depending on customs clearance.</p>
          </div>
        </div>
      </motion.div>

      {/* Packaging & Handling */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white p-8 rounded-xl shadow-md border mb-12"
      >
        <h2 className="text-2xl font-bold mb-4">Packaging & Handling</h2>
        <p className="text-gray-700 leading-relaxed">
          Every order is packed with care using premium protective material to ensure
          your products arrive safely. Fragile items receive additional protective
          layers to minimize transit-related damages.
        </p>
      </motion.div>

      {/* Shipping Partners */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white p-8 rounded-xl shadow-md border mb-12"
      >
        <h2 className="text-2xl font-bold mb-4">Our Shipping Partners</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          We work with trusted courier services to ensure fast and safe delivery:
        </p>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>DHL Express</li>
          <li>Blue Dart</li>
          <li>Delhivery</li>
          <li>FedEx</li>
          <li>Aramex (For Middle East)</li>
        </ul>
      </motion.div>

      {/* Customs Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white p-8 rounded-xl shadow-md border mb-12"
      >
        <h2 className="text-2xl font-bold mb-4">Customs & Additional Charges</h2>
        <p className="text-gray-700 leading-relaxed">
          For international deliveries, customs duties and taxes may apply depending
          on your country. These charges are not included in the product or shipping
          price and must be paid by the customer.
        </p>
      </motion.div>

      {/* Support Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-black text-white p-10 rounded-2xl shadow-xl"
      >
        <div className="flex items-center gap-4 mb-4">
          <FiShield className="text-4xl" />
          <h2 className="text-2xl font-bold">Need Shipping Support?</h2>
        </div>
        <p className="text-gray-300 mb-4">
          If your order is delayed, misplaced, or facing delivery issues,
          our support team is here to help.
        </p>
        <div className="flex flex-col gap-2">
          <p className="flex items-center gap-2">
            <FiMail /> support@example.com
          </p>
          <p className="flex items-center gap-2">
            <FiMapPin /> Help Desk (Mon–Sat: 10AM – 7PM)
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default ShippingPolicy;
