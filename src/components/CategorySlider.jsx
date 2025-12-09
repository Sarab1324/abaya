import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import categoryFallback from "../assets/category1.webp"; // default image

const CategorySlider = () => {
  const categories = useSelector((s) => s.categories.list || []);
  const subcategories = useSelector((s) => s.subcategories.list || []);

  const [index, setIndex] = useState(0);

  const getVisibleSlides = () => {
    if (window.innerWidth < 640) return 3;
    if (window.innerWidth < 768) return 4;
    if (window.innerWidth < 1024) return 5;
    return 7;
  };

  const [visibleSlides, setVisibleSlides] = useState(getVisibleSlides());

  useEffect(() => {
    const handleResize = () => setVisibleSlides(getVisibleSlides());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ---------------------------------------------
  // 🔥 BUILD CATEGORY LIST WITH SAFE FALLBACKS
  // ---------------------------------------------
  const sliderItems = categories.map((cat) => ({
    name: cat.name,
    image: cat.image || categoryFallback, // safe fallback
  }));

  const next = () => setIndex((prev) => (prev + 1) % sliderItems.length);
  const prev = () => setIndex((prev) => (prev - 1 + sliderItems.length) % sliderItems.length);

  useEffect(() => {
    const auto = setInterval(next, 2500);
    return () => clearInterval(auto);
  }, [sliderItems.length]);

  const getVisible = () => {
    let items = [];
    for (let i = 0; i < visibleSlides; i++) {
      items.push(sliderItems[(index + i) % sliderItems.length] || {});
    }
    return items;
  };

  return (
    <div className="w-full relative overflow-x-hidden px-4 mt-10">
      <h2 className="text-center text-3xl font-semibold mb-6 text-gray-800">
        We bring Elegance to your wardrobe
      </h2>

      {/* Desktop navigation */}
      <button
        onClick={prev}
        className="hidden sm:flex absolute left-2 top-[58%] -translate-y-1/2 bg-black/50 text-white p-3 rounded-full z-10"
      >
        <ArrowLeftIcon size={20} />
      </button>

      <button
        onClick={next}
        className="hidden sm:flex absolute right-2 top-[58%] -translate-y-1/2 bg-black/50 text-white p-3 rounded-full z-10"
      >
        <ArrowRightIcon size={20} />
      </button>

      {/* Mobile navigation */}
      <button
        onClick={prev}
        className="sm:hidden absolute left-0 top-[60%] -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10"
      >
        <ArrowLeftIcon size={16} />
      </button>

      <button
        onClick={next}
        className="sm:hidden absolute right-0 top-[60%] -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10"
      >
        <ArrowRightIcon size={16} />
      </button>

      {/* Slider */}
      <div className="overflow-hidden">
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-5">
          {getVisible().map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <img
                src={item.image || categoryFallback}
                alt={item.name || "Category"}
                className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full object-cover shadow-md"
              />
              <p className="mt-2 sm:mt-3 font-medium text-sm sm:text-base">
                {item.name || "Unnamed"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySlider;
