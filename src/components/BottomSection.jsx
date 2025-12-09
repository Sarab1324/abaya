import React from "react";
import { Truck, ThumbsUp, CreditCard, Headphones } from "lucide-react";

const features = [
  {
    icon: <Truck className="text-white w-6 h-6" />, 
    title: "Free Shipping",
    desc: "Free shipping all over the US",
  },
  {
    icon: <ThumbsUp className="text-white w-6 h-6" />, 
    title: "100% Satisfaction",
    desc: "Free shipping all over the US",
  },
  {
    icon: <CreditCard className="text-white w-6 h-6" />, 
    title: "Secure Payments",
    desc: "Free shipping all over the US",
  },
  {
    icon: <Headphones className="text-white w-6 h-6" />, 
    title: "24/7 Support",
    desc: "Free shipping all over the US",
  },
];

export default function BottomSection() {
  return (
    <div className="w-full flex flex-col md:flex-row justify-between gap-6 md:gap-4 px-4 md:px-10 py-12">
      {features.map((item, i) => (
        <div
          key={i}
          className="flex items-center gap-4 bg-green-100/60 py-5 px-4 rounded-2xl shadow-sm w-full"
        >
          <div className="bg-green-600 w-14 h-14 rounded-full flex items-center justify-center">
            {item.icon}
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}