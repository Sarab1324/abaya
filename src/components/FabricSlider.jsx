import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import React, { useState, useEffect } from "react";
import fabrics1 from "../assets/fabrics1.webp";

const fabrics = [
  { name: "Organza", img: fabrics1},
  { name: "Muslin", img: fabrics1 },
  { name: "Jorrget", img: fabrics1 },
  { name: "Shiffon", img: fabrics1 },
  { name: "Silk", img: fabrics1 },
  { name: "Cotton", img: fabrics1 },
  { name: "Linen", img: fabrics1 },
  { name: "Wollen", img: fabrics1 },
];

const FabricSlider = () => {
  const [index, setIndex] = useState(0);
  
  // Responsive visible slides
  const getVisibleSlides = () => {
    if (window.innerWidth < 640) return 4; // mobile
    if (window.innerWidth < 768) return 5; // sm
    if (window.innerWidth < 1024) return 6; // md
    return 7; // lg and above
  };

  const [visibleSlides, setVisibleSlides] = useState(getVisibleSlides());

  useEffect(() => {
    const handleResize = () => {
      setVisibleSlides(getVisibleSlides());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % fabrics.length);
  const prev = () => setIndex((prev) => (prev - 1 + fabrics.length) % fabrics.length);

  useEffect(() => {
    const auto = setInterval(next, 2500);
    return () => clearInterval(auto);
  }, []);

  const getVisible = () => {
    let items = [];
    for (let i = 0; i < visibleSlides; i++) {
      items.push(fabrics[(index + i) % fabrics.length]);
    }
    return items;
  };

  return (
    <div className="w-full mt-14 overflow-x-hidden relative px-4">
      <h2 className="text-center text-3xl font-semibold mb-6 text-gray-800">Explore by Fabric</h2>

      {/* Navigation Buttons - Hidden on mobile, visible on sm and above */}
      <button 
        onClick={prev} 
        className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full z-20"
      >
        <ArrowLeftIcon size={20} />
      </button>

      <button 
        onClick={next} 
        className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full z-20"
      >
        <ArrowRightIcon size={20} />
      </button>

      {/* Mobile Navigation Buttons */}
      <button 
        onClick={prev} 
        className="sm:hidden absolute left-0 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-20"
      >
        <ArrowLeftIcon size={16} />
      </button>

      <button 
        onClick={next} 
        className="sm:hidden absolute right-0 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-20"
      >
        <ArrowRightIcon size={16} />
      </button>

      {/* Slider Container */}
      <div className="overflow-hidden">
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-2.5 sm:gap-5 justify-center">
          {getVisible().map((item, i) => (
            <div 
              key={i} 
              className="flex flex-col items-center text-center transition-transform duration-300"
            >
              <img 
                src={item.img} 
                alt={item.name} 
                className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-lg object-cover shadow-md" 
              />
              <p className="mt-2 sm:mt-3 font-medium text-sm sm:text-base">{item.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Dots Indicator */}
      <div className="sm:hidden flex justify-center mt-6 space-x-2">
        {Array.from({ length: Math.ceil(fabrics.length / visibleSlides) }).map((_, dotIndex) => (
          <button
            key={dotIndex}
            onClick={() => setIndex(dotIndex * visibleSlides)}
            className={`w-2 h-2 rounded-full ${
              Math.floor(index / visibleSlides) === dotIndex ? 'bg-gray-800' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default FabricSlider;