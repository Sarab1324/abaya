import React from "react";
import newsletterBg from "../assets/newsletter-bg.png";
import newsletterimg from '../assets/newsletterimg.jpg';

export default function Newsletter() {
  return (
    <div className="w-full md:-mt-8 -mt-6 px-10">
        <div
      className="w-full rounded-3xl bg-gray-700 md:max-h-[400px] max-h-[600px] overflow-hidden mt-10"
      style={{
        backgroundImage: `url(${newsletterBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col bg-gray-800/70 bg-opacity-20 lg:flex-row items-center justify-between w-full py-12 gap-8">
        {/* LEFT CONTENT */}
        <div className="text-white px-4 lg:px-10 w-full lg:w-1/2">
          <h2 className="text-2xl md:text-3xl font-semibold mb-3">
            Don’t Miss Out on Bestsellers Deals
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-8">
            SIGN UP FOR THE UPDATE NEWSLETTER
          </h3>

          {/* INPUT + BUTTON */}
          <div className="flex items-center bg-white/10 rounded-full border border-white/30 p-1 w-full max-w-xl backdrop-blur-md">
            <input
              type="email"
              placeholder="Your email address..."
              className="flex-1 bg-transparent outline-none text-white placeholder-white px-4 py-3 text-sm md:text-base"
            />
            <button className="bg-white text-gray-900 font-semibold rounded-full px-6 py-3 text-sm md:text-base transition">
              Subscribe
            </button>
          </div>
        </div>

        {/* RIGHT IMAGES */}
        <div className="flex justify-center lg:justify-end w-full lg:w-1/2">
          <div className="flex gap-4 ">
            <img
              src={newsletterimg}
              className="h-56 md:h-80 lg:h-[300px] md:px-0 px-2  md:mr-12 mr-0 object-cover rounded-xl"
              alt="model"
            />
           
          
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
