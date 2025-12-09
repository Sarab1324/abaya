import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import offer1 from "../assets/offer1.webp";
import offer2 from "../assets/offer2.png";
import offer3 from "../assets/offer3.png";

const offers = [
  {
    id: 1,
    title: "Limited Time Offer",
    discount: "30% OFF",
    description:
      "Welcome to Umair Abaya! Enjoy 30% off your first purchase of elegant hijabs & modest fashion essentials.",
    img: offer1,
  },
  {
    id: 2,
    title: "Ramadan Special",
    discount: "25% OFF",
    description:
      "Celebrate Ramadan with exclusive discounts on premium abayas and hijabs. Shop now and save big!",
    img: offer2,
  },
  {
    id: 3,
    title: "New Collection Offer",
    discount: "20% OFF",
    description:
      "Introducing our latest arrivals! Enjoy limited‑time discounts on brand‑new luxury abayas.",
    img: offer3,
  },
];

export default function SpecialOffers() {
  const [index, setIndex] = useState(0);
  // Countdown logic (2 days from now)
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const target = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000); // 2 days from now

    const timer = setInterval(() => {
      const now = new Date();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft({ Days: 0, Hours: 0, Minutes: 0, Seconds: 0 });
        clearInterval(timer);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({
        Days: days,
        Hours: hours,
        Minutes: minutes,
        Seconds: seconds,
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % offers.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const current = offers[index];

  return (
    <div className="w-full h-[540px] md:h-[400px] md:px-10 px-6 flex flex-col md:flex-row overflow-hidden md:rounded-2xl">
      {/* LEFT IMAGE */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full relative">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.img}
            src={current.img}
            alt="offer image"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.7 }}
            className="w-full h-full md:rounded-l-xl object-cover"
          />
        </AnimatePresence>
      </div>

      {/* RIGHT CONTENT */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full bg-gradient-to-b md:rounded-r-xl from-gray-900/90 to-gray-800/80 text-white flex items-center p-3.5 md:p-12 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.7 }}
            className="space-y-4 md:space-y-6"
          >
            <h2 className="text-2xl md:text-4xl font-semibold">
              {current.title}
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold text-yellow-400">
              {current.discount}
            </h3>
            <p className="text-sm md:text-lg leading-relaxed max-w-md">
              {current.description}
            </p>

            {/* Countdown */}
            <div className="flex items-center gap-3 mt-6">
              {timeLeft &&
                Object.entries(timeLeft).map(([label, value], i) => (
                  <div key={i} className="flex items-center">
                    {/* Time Box */}
                    <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/20 shadow-md">
                      <div className="text-xl md:text-4xl font-bold text-white text-center">
                        {String(value).padStart(2, "0")}
                      </div>
                      <div className="text-[8px] md:text-xs text-gray-300 text-center mt-1 uppercase tracking-wide">
                        {label}
                      </div>
                    </div>

                    {/* Colon Separator (except last) */}
                    {i !== Object.entries(timeLeft).length - 1 && (
                      <div className="text-2xl md:text-4xl font-bold text-white mx-2">
                        :
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
