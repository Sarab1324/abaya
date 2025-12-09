import React, { useState } from "react";
import { FaSearch, FaQuestionCircle, FaChevronDown } from "react-icons/fa";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "How do I place an order?",
      a: "Browse any product, choose size & color, add it to your cart, and proceed to checkout.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept UPI, Credit/Debit Cards, Net Banking, Wallets, and COD (Cash on Delivery).",
    },
    {
      q: "Can I modify or cancel my order?",
      a: "Yes, you can modify or cancel your order within 12 hours of placing it. After dispatch, cancellation may not be possible.",
    },
    {
      q: "How do I track my order?",
      a: "Once your order is shipped, you will receive a tracking ID via SMS and email.",
    },
    {
      q: "What if I receive a damaged or wrong product?",
      a: "Don’t worry! Contact our support team within 48 hours with photos, and we will resolve it quickly.",
    },
    {
      q: "How long does delivery take?",
      a: "Standard delivery takes 4–7 business days depending on your location. Remote areas may take longer.",
    },
    {
      q: "Do you offer refunds?",
      a: "Yes, refunds are issued within 5–7 working days after product inspection.",
    },
  ];

  const toggleFAQ = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="px-6 md:px-10 py-10 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 flex justify-center items-center gap-3">
          <FaQuestionCircle className="text-blue-600" /> FAQs
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto mt-3">
          Find answers to the most frequently asked questions about orders,
          payments, shipping, and more.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-10">
        <div className="flex items-center bg-white shadow rounded-full px-4 py-3">
          <FaSearch className="text-gray-500 mr-3" />
          <input
            type="text"
            placeholder="Search your question..."
            className="w-full outline-none"
          />
        </div>
      </div>

      {/* Popular Topics */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-5">
          Popular Topics
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "Order Issues",
            "Shipping Info",
            "Return & Refunds",
            "Payments",
            "Product Details",
            "Cancellation",
            "Tracking",
            "Account Help",
          ].map((topic, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-xl shadow hover:shadow-md cursor-pointer text-center font-medium text-gray-700 transition"
            >
              {topic}
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="bg-white p-6 md:p-10 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-xl overflow-hidden bg-white"
            >
              <button
                onClick={() => toggleFAQ(i)}
                className="w-full flex justify-between items-center p-4 text-left"
              >
                <h3 className="text-lg font-semibold text-gray-800">
                  {faq.q}
                </h3>
                <FaChevronDown
                  className={`text-gray-600 transition-transform ${
                    openIndex === i ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-40 p-4 pt-0" : "max-h-0"
                }`}
              >
                <p className="text-gray-600">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Help CTA */}
      <div className="text-center mt-14">
        <h3 className="text-xl font-bold text-gray-800">Still Need Help?</h3>
        <p className="text-gray-600 mt-2">
          Our team is available 24/7 to assist you with anything you need.
        </p>

        <a
          href="/contact"
          className="inline-block mt-5 bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-blue-700 transition"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
};

export default FAQ;
