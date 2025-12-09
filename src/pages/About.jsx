import React from "react";
import { motion } from "framer-motion";
import aboutHero from "../assets/aboutHero.webp";
import aboutSec1 from "../assets/aboutSec1.webp";
import aboutSec2 from "../assets/aboutSec2.webp";



export default function About() {
  return (
    <div className="w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Hero Section */}
      <section
        className="w-full h-[80vh] bg-cover bg-center flex items-center px-6 md:px-10"
        style={{ backgroundImage: `url(${aboutHero})` }}
      >
        <div className="max-w-2xl text-white drop-shadow-xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Story</h2>
          <p className="text-lg leading-relaxed md:text-xl">
            At Umair Abaya, we firmly believe that tradition and culture go hand in hand
            with style. A style that is as timeless as our faith. We are continuously
            working to change perceptions and raise expectations about how the modern
            Muslim woman looks and more importantly, how she feels.
          </p>
        </div>
      </section>

      {/* Mission & Founder Section */}
      <section className="w-full px-6 md:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">Our Mission</h2>
          <p className="text-lg leading-relaxed mb-6">
            Our mission is to become the leading brand for Muslim fashion by offering
            beautifully crafted garments at a competitive price. We create a space where
            customers can gain insight into the modest fashion world while receiving a
            personalized shopping experience.
          </p>
          <p className="text-lg leading-relaxed">
            With every collection, we aim to bridge tradition with modernity, providing
            elegant modest wear that empowers women to express their identity with
            confidence and grace.
          </p>
        </div>

        <div className="flex justify-center items-start">
          <img
            src={aboutSec1}
            alt="mission-section"
            className="rounded-xl shadow-lg w-[600px] h-[56vh] object-cover"
          />
        </div>
      </section>

      {/* Founder Message Section */}
      <section className="w-full px-6 md:px-10 py-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

         <div className="flex justify-center">
          <div className="bg-white shadow-xl rounded-xl p-4 md:-mt-12 ">
            <img
              src={aboutSec2}
              className="rounded-lg w-[650px] h-[69vh]"
              alt="founder"
            />
          </div>
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">
            A Message From Our Founder
          </h2>
          <p className="text-lg leading-relaxed mb-4">
            Since our launch in 2018, Umair Abaya has grown into a global community of
            women who choose authenticity, elegance, and integrity. We are honored and
            humbled by your trust and support.
          </p>
          <p className="text-lg leading-relaxed mb-4">
            Our commitment is not just to fashion, but to creating a meaningful
            experience for every woman who wears our pieces. We design with purpose,
            intention, and care — so you feel confident in every step you take.
          </p>
          <p className="text-lg leading-relaxed">
            We look forward to continuing this journey with you. Thank you for being a
            part of Umair Abaya.
          </p>
        </div>

       
      </section>

      {/* Extra Content Section */}
      <section className="w-full px-6 md:px-8 py-12 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-center">
          What We Stand For
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
          <div className="p-6 bg-white shadow-md rounded-xl">
            <h3 className="text-xl font-semibold mb-3">Elegance with Purpose</h3>
            <p className="text-lg leading-relaxed">
              Every design is crafted with meaning — blending culture, faith, and
              contemporary style.
            </p>
          </div>

          <div className="p-6 bg-white shadow-md rounded-xl">
            <h3 className="text-xl font-semibold mb-3">Unmatched Quality</h3>
            <p className="text-lg leading-relaxed">
              From fabric selection to craftsmanship, our garments are built to last and
              feel luxurious.
            </p>
          </div>

          <div className="p-6 bg-white shadow-md rounded-xl">
            <h3 className="text-xl font-semibold mb-3">Community First</h3>
            <p className="text-lg leading-relaxed">
              We’re more than a brand — we’re a community that values modesty, strength,
              and unity.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}