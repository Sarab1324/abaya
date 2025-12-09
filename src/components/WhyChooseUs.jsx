// WhyChooseUs.jsx
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { id: 1, value: 10, label1: "Years of Experience in", label2: "Modest Fashion", suffix: "+" },
  { id: 2, value: 5000, label1: "Happy customers all", label2: "Around the World", suffix: "+" },
  { id: 3, value: 100, label1: "Premium Quality &", label2: "Ethical Fabric", suffix: "%" },
  { id: 4, value: 200, label1: "Exclusive Abaya &", label2: "High Designs", suffix: "+" },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  // Detect scroll when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setStartCount(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  return (
    <div
      ref={sectionRef}
      className="w-full px-4 md:px-10  py-8 bg-white"
    >
      {/* Heading Section */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center text-[27px] md:text-4xl font-semibold text-gray-800"
      >
        WHY CHOOSE UMAIR ABAYA
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center italic text-gray-600 mt-4 text-[23px] md:text-2xl font-semibold max-w-3xl mx-auto"
      >
        Experience the difference in quality, service & values.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-center text-gray-600 mt-2 text-[19px] md:text-lg max-w-4xl mx-auto"
      >
        We're committed to delivering excellence in every detail, from the products we
        offer to the care we provide. <br className="md:block hidden" /> With a foundation built on trust and integrity,
        we aim to exceed your expectations at every step.
      </motion.p>

      {/* Divider Line */}
      <div className="w-full border-t border-gray-300 my-10"></div>

      {/* Stats Section */}
      <div className="grid grid-cols-2  lg:grid-cols-4 md:gap-6 gap-3">
        {stats.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-[#b3bfce] rounded-lg md:p-6.5 p-3 text-center shadow-sm"
          >
            {/* Count-Up Animation */}
            <h3 className="text-3xl md:text-5xl font-bold text-black">
              {startCount ? (
                <CountUpNumber end={item.value} suffix={item.suffix} />
              ) : (
                "0"
              )}
            </h3>

            <p className="md:text-lg text-base mt-4 font-medium text-gray-800">
              {item.label1}
            </p>
            <p className="md:text-lg text-base text-gray-800">{item.label2}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------
   COUNT-UP NUMBER COMPONENT
---------------------------*/
function CountUpNumber({ end, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // 2 sec
    const increment = end / (duration / 20);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(counter);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(counter);
  }, [end]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}
