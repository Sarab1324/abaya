import React from "react";
import { motion } from "framer-motion";
import whatweare1 from '../assets/whatweare1.webp';
import whatweare2 from '../assets/whatweare2.jpeg';

const WhatAreWe = () => {
  return (
    <div className="w-full overflow-hidden bg-white px-4 md:px-10 pt-14 pb-6">
      {/* Heading */}
       <motion.h3
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl text-center md:text-4xl font-semibold text-gray-700 mb-4"
        >
          WELCOME TO Umair Abaya
        </motion.h3>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center tracking-wide italic text-3xl md:text-4xl text-gray-600 md:mb-10 mb-5"
      >
        Why we are Here
      </motion.h2>

      {/* Content Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10 gap-6 items-center">
        {/* Left Image */}
        <motion.img
          src={whatweare1}
          alt="Women Group"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-xl shadow-lg w-full md:h-[46vh] h-[24vh] object-cover"
        />

        {/* Right Text */}
        <motion.p
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-gray-600 text-lg leading-8"
        >
          Welcome to Umair Abaya, where we showcase our exquisite collection of
          lighting and designs that blend luxurious fabrics with modern elegance.
          Explore our extraordinary range, crafted to elevate any space
          throughout the year. Whether for a special occasion, festival, or a
          thoughtful gesture, our curated selection offers a variety of stylish
          and innovative lighting solutions that combine fashion and
          functionality. Discover the joy of transforming your environment with
          Umair Abaya unique offerings.
        </motion.p>
      </div>

      {/* Second Section */}
      <div className="md:mt-14 mt-7 text-center">
       
        <motion.h4
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="italic text-xl md:text-4xl text-gray-600 tracking-wide md:mb-10 mb-5"
        >
          FOR THE ONES WHO LOVE MODESTY
        </motion.h4>

        <motion.img
          src={whatweare2}
          alt="Modesty"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-xl shadow-lg w-full md:max-h-[450px] max-h-[250px] object-cover"
        />
      </div>
    </div>
  );
};

export default WhatAreWe;
