import React from "react";
import { FaUndo, FaTruck, FaShieldAlt, FaMoneyBillWave } from "react-icons/fa";

const ReturnPolicy = () => {
  return (
    <div className="px-6 md:px-10 py-10 bg-gray-50">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Return & Refund Policy</h1>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Your satisfaction is our priority. If something isn’t right, we’re here to help with a smooth and hassle-free return process.
        </p>
      </div>

      {/* Main Highlights */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <FaUndo className="text-4xl text-blue-600 mb-3" />
          <h3 className="text-xl font-semibold mb-2">Easy Returns</h3>
          <p className="text-gray-600">
            Return unused products within 7 days with original packaging.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <FaTruck className="text-4xl text-green-600 mb-3" />
          <h3 className="text-xl font-semibold mb-2">Fast Processing</h3>
          <p className="text-gray-600">
            Return requests are processed quickly for a smooth experience.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <FaMoneyBillWave className="text-4xl text-yellow-500 mb-3" />
          <h3 className="text-xl font-semibold mb-2">Quick Refunds</h3>
          <p className="text-gray-600">
            Refunds are initiated within 5-7 working days after inspection.
          </p>
        </div>
      </div>

      {/* Conditions Section */}
      <div className="bg-white rounded-xl p-8 shadow mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Conditions for Returns</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>Items must be unused, unworn, and in their original packaging.</li>
          <li>Must include the original invoice or proof of purchase.</li>
          <li>No returns accepted for products bought during special sales.</li>
          <li>Products damaged due to misuse are not eligible for return.</li>
          <li>Return must be initiated within 7 days of receiving the product.</li>
        </ul>
      </div>

      {/* Refund Section */}
      <div className="bg-white rounded-xl p-8 shadow mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Refund Process</h2>
        <p className="text-gray-700 mb-4">
          Once we receive your returned item, our quality assurance team will inspect it.
          After successful verification, your refund will be processed.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-4">Refund Timelines</h3>
        <ul className="list-disc ml-6 text-gray-700 mt-2 space-y-2">
          <li>Online Payment (UPI, Net Banking, Wallets): 3-5 business days</li>
          <li>Credit/Debit Card: 5-7 business days</li>
          <li>Cash on Delivery: Refund via bank transfer within 3-5 business days</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-800 mt-6">Non-Refundable Items</h3>
        <ul className="list-disc ml-6 text-gray-700 mt-2 space-y-2">
          <li>Used or damaged items</li>
          <li>Products with missing accessories</li>
          <li>Customized or personalized items</li>
        </ul>
      </div>

      {/* How to Request Return */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl p-8 mb-12 shadow">
        <h2 className="text-2xl font-bold mb-4">How to Request a Return?</h2>
        <ol className="list-decimal ml-6 space-y-2">
          <li>Go to the “Customer Care” section on our website.</li>
          <li>Click on “Return & Refund Request”.</li>
          <li>Fill in your order ID, registered email, and product details.</li>
          <li>Our support team will contact you within 24–48 hours.</li>
        </ol>
      </div>


      {/* Support Section */}
      <div className="text-center bg-white p-8 rounded-xl shadow">
        <FaShieldAlt className="text-5xl text-blue-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Need Help?</h3>
        <p className="text-gray-700">
          Our support team is available 7 days a week to assist you.
        </p>
        <a
          href="/contact"
          className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
};

export default ReturnPolicy;
