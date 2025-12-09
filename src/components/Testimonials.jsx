import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Sample Testimonials
const testimonials = [
  {
    text: "The quality is exceptional and the designs are so elegant. Decent piece's.",
    name: "IANDON KIRATA",
    rating: 5,
  },
  {
    text: "Finally found a brand that understands modest fashion. The abayas are stylish.",
    name: "Zara M.",
    rating: 5,
  },
  {
    text: "Amazing craftsmanship and premium fabric. Highly recommended!",
    name: "Maha R.",
    rating: 5,
  },
  {
    text: "Top‑notch quality and fast delivery. I absolutely love their collection!",
    name: "Areeba S.",
    rating: 5,
  },
  {
    text: "Beautiful designs and great value for money. Will shop again!",
    name: "Hiba L.",
    rating: 5,
  },
  {
    text: "Amazing craftsmanship and premium fabric. Highly recommended!",
    name: "Maha R.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  // Responsive grouping
  const getItemsPerSlide = () => {
    if (window.innerWidth < 768) return 1; // mobile: 1 testimonial
    return 3; // desktop: 3 testimonials
  };

  const [itemsPerSlide, setItemsPerSlide] = useState(getItemsPerSlide());

  useEffect(() => {
    const handleResize = () => {
      setItemsPerSlide(getItemsPerSlide());
      setIndex(0); // Reset to first slide on resize
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / itemsPerSlide));
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + Math.ceil(testimonials.length / itemsPerSlide)) % Math.ceil(testimonials.length / itemsPerSlide));
  };

  useEffect(() => {
    const auto = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(auto);
  }, [itemsPerSlide]);

  const grouped = [];
  for (let i = 0; i < testimonials.length; i += itemsPerSlide) {
    grouped.push(testimonials.slice(i, i + itemsPerSlide));
  }

  return (
    <div className="w-full overflow-x-hidden py-10 px-4 md:px-10">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-800">What Our Customers Say</h2>
      <p className="text-center text-gray-500 mt-2 mb-6 text-sm md:text-base">Real experiences from our valued community</p>

      <div className="relative w-full max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className={`grid ${itemsPerSlide === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'} gap-6`}
          >
            {grouped[index]?.map((item, i) => (
              <div key={i} className="bg-gray-800 text-white p-6 rounded-xl shadow-md min-h-[180px] flex flex-col justify-between">
                <p className="italic text-lg leading-relaxed">“{item.text}”</p>
                <div className="mt-4 flex flex-col items-end">
                  <p className="font-semibold">- {item.name}</p>
                  <div className="flex mt-2">
                    {Array(item.rating)
                      .fill(0)
                      .map((_, i) => (
                        <span key={i} className="text-yellow-400 text-2xl">★</span>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Desktop Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 bg-gray-200 hover:bg-gray-300 p-2 rounded-full shadow"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={nextSlide}
          className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 bg-gray-200 hover:bg-gray-300 p-2 rounded-full shadow"
        >
          <ChevronRight size={20} />
        </button>

        {/* Mobile Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="md:hidden absolute -left-3 top-1/2 -translate-y-1/2 bg-gray-600 hover:bg-gray-500 text-white p-2 rounded-full shadow z-10"
        >
          <ChevronLeft size={16} />
        </button>

        <button
          onClick={nextSlide}
          className="md:hidden absolute -right-3 top-1/2 -translate-y-1/2 bg-gray-600 hover:bg-gray-500 text-white p-2 rounded-full shadow z-10"
        >
          <ChevronRight size={16} />
        </button>

        {/* Mobile Dots Indicator */}
        <div className="md:hidden flex justify-center mt-6 space-x-2">
          {Array.from({ length: grouped.length }).map((_, dotIndex) => (
            <button
              key={dotIndex}
              onClick={() => setIndex(dotIndex)}
              className={`w-3 h-3 rounded-full ${
                index === dotIndex ? 'bg-gray-800' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}