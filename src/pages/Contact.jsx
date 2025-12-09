// import React from "react";
// import { motion } from "framer-motion";

// const Contact = () => {
//   return (
//     <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
//       {/* Page Header */}
//       <div className="w-full text-black py-16 text-center">
//         <motion.h1 
//           initial={{ opacity: 0, y: -20 }} 
//           animate={{ opacity: 1, y: 0 }} 
//           className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4"
//         >
//           Get In Touch
//         </motion.h1>
//         <motion.p 
//           initial={{ opacity: 0 }} 
//           animate={{ opacity: 1 }} 
//           transition={{ delay: 0.3 }} 
//           className="mt-2 text-xl text-gray-600 max-w-2xl mx-auto"
//         >
//           We're here to assist you 24/7 with dedicated support and tailored solutions
//         </motion.p>
//       </div>

//       {/* Main Content Grid */}
//       <div className="max-w-7xl mx-auto px-4 pb-20">
//         {/* Top Row - Contact Info & Map */}
//         <div className="grid lg:grid-cols-2 gap-8 mb-16">
//           {/* Contact Information */}
//           <motion.div 
//             initial={{ opacity: 0, x: -40 }} 
//             animate={{ opacity: 1, x: 0 }}
//             className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20"
//           >
//             <div className="flex items-center mb-6">
//               <div className="w-2 h-10 bg-blue-600 rounded-full mr-4"></div>
//               <h2 className="text-3xl font-bold text-gray-800">Get In Touch</h2>
//             </div>
//             <p className="text-gray-600 mb-8 text-lg leading-relaxed">
//               Whether you have a question about services, pricing, need a demo, or anything else,
//               our team is ready to answer all your questions.
//             </p>

//             <div className="space-y-6">
//               {[
//                 { icon: "📞", label: "Phone", value: "+91 98765 43210" },
//                 { icon: "✉️", label: "Email", value: "support@example.com" },
//                 { icon: "🕒", label: "Office Hours", value: "Mon - Sat (10 AM - 7 PM)" },
//                 { icon: "📍", label: "Address", value: "21, Business Tower, Raipur, India" }
//               ].map((item, index) => (
//                 <div key={index} className="flex items-center p-4 rounded-xl bg-blue-50/50 hover:bg-blue-50 transition-colors duration-300">
//                   <span className="text-2xl mr-4">{item.icon}</span>
//                   <div>
//                     <p className="font-semibold text-gray-800">{item.label}</p>
//                     <p className="text-gray-600">{item.value}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Map Section */}
//           <motion.div 
//             initial={{ opacity: 0, x: 40 }} 
//             animate={{ opacity: 1, x: 0 }}
//             className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20"
//           >
//             <div className="flex items-center mb-6">
//               <div className="w-2 h-10 bg-blue-600 rounded-full mr-4"></div>
//               <h2 className="text-3xl font-bold text-gray-800">Our Location</h2>
//             </div>
//             <div className="w-full h-96 rounded-2xl overflow-hidden shadow-lg">
//               <iframe
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3709.331520092972!2d81.62802867454435!3d21.251384180479867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd7bfa7e3c55%3A0xa85cfbaa7e76bc74!2sRaipur%2C%20Chhattisgarh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
//                 width="100%"
//                 height="100%"
//                 style={{ border: 0 }}
//                 allowFullScreen=""
//                 loading="lazy"
//                 className="rounded-2xl"
//               ></iframe>
//             </div>
//           </motion.div>
//         </div>

//         {/* Middle Row - Contact Form & FAQ */}
//         <div className="grid lg:grid-cols-2 gap-8 mb-16">
//           {/* Contact Form */}
//           <motion.div 
//             initial={{ opacity: 0, y: 40 }} 
//             animate={{ opacity: 1, y: 0 }}
//             className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 shadow-xl"
//           >
//             <h2 className="text-3xl font-bold text-white mb-2">Make Custom Request</h2>
//             <p className="text-blue-100 mb-6">Send us your requirements and we'll get back to you shortly</p>
            
//             <form className="space-y-4">
//               <div className="grid md:grid-cols-2 gap-4">
//                 <input 
//                   type="text" 
//                   placeholder="Full Name" 
//                   className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300" 
//                 />
//                 <input 
//                   type="email" 
//                   placeholder="Email Address" 
//                   className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300" 
//                 />
//               </div>
//               <div className="grid md:grid-cols-2 gap-4">
//                 <input 
//                   type="text" 
//                   placeholder="Phone Number" 
//                   className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300" 
//                 />
//                 <input 
//                   type="text" 
//                   placeholder="Subject" 
//                   className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300" 
//                 />
//               </div>
//               <textarea 
//                 placeholder="Your Message" 
//                 className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300 h-32 resize-none" 
//               />
//               <button 
//                 type="submit" 
//                 className="w-full bg-white text-blue-600 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
//               >
//                 Send Request
//               </button>
//             </form>
//           </motion.div>

//           {/* FAQ Section */}
//           <motion.div 
//             initial={{ opacity: 0, y: 40 }} 
//             animate={{ opacity: 1, y: 0 }}
//             className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20"
//           >
//             <div className="flex items-center mb-6">
//               <div className="w-2 h-10 bg-blue-500 rounded-full mr-4"></div>
//               <h2 className="text-3xl font-bold text-gray-800">Frequently Asked Questions</h2>
//             </div>

//             <div className="space-y-4">
//               {[
//                 { q: "How can I contact support?", a: "You can reach our support team 24/7 via email or phone." },
//                 { q: "Where is your office located?", a: "Our office is located in Raipur, India." },
//                 { q: "Do you offer custom solutions?", a: "Yes, we provide fully customizable solutions for all clients." },
//               ].map((faq, index) => (
//                 <div 
//                   key={index} 
//                   className="group border-l-4 border-blue-500 bg-gradient-to-r from-white to-blue-50/30 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
//                 >
//                   <h3 className="font-bold text-gray-800 text-lg mb-2 group-hover:text-blue-600 transition-colors duration-300">
//                     {faq.q}
//                   </h3>
//                   <p className="text-gray-600 leading-relaxed">{faq.a}</p>
//                 </div>
//               ))}
//             </div>
//           </motion.div>
//         </div>

//         {/* Why Choose Us */}
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }} 
//           animate={{ opacity: 1, y: 0 }}
//           className="mb-16"
//         >
//           <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Why Choose Us</h2>
//           <p className="text-gray-600 text-center text-lg mb-12 max-w-2xl mx-auto">
//             We are committed to delivering exceptional service and building lasting relationships with our clients
//           </p>

//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               { 
//                 icon: "🚀", 
//                 title: "Fast Response", 
//                 description: "Our team responds quickly to all queries with priority support.",
//                 color: "from-blue-500 to-cyan-500"
//               },
//               { 
//                 icon: "👨‍💼", 
//                 title: "Professional Team", 
//                 description: "We have highly skilled and experienced professionals.",
//                 color: "from-purple-500 to-pink-500"
//               },
//               { 
//                 icon: "⭐", 
//                 title: "100% Satisfaction", 
//                 description: "We guarantee customer satisfaction with all our services.",
//                 color: "from-blue-500 to-red-500"
//               }
//             ].map((feature, index) => (
//               <div 
//                 key={index} 
//                 className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 text-center group hover:transform hover:scale-105 transition-all duration-300"
//               >
//                 <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-2xl mb-6 group-hover:rotate-12 transition-transform duration-300`}>
//                   {feature.icon}
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
//                 <p className="text-gray-600 leading-relaxed">{feature.description}</p>
//               </div>
//             ))}
//           </div>
//         </motion.div>

//         {/* CTA Section */}
//         <motion.div 
//           initial={{ opacity: 0, scale: 0.95 }} 
//           animate={{ opacity: 1, scale: 1 }}
//           className="bg-gradient-to-r from-blue-200 to-gray-200 rounded-2xl p-12 shadow-2xl text-center"
//         >
//           <h2 className="text-4xl font-bold text-black mb-4">We Are Always Here To Help</h2>
//           <p className="text-gray-800 text-lg leading-relaxed max-w-3xl mx-auto mb-8">
//             Our mission is to deliver high-quality service with full transparency and integrity.
//             We ensure every customer receives dedicated support and tailored solutions.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button className="bg-black text-white hover:text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
//               Call Now: +91 98765 43210
//             </button>
//             <button className="border-2 border-gray-800 text-gray-800 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100/10 transform hover:scale-105 transition-all duration-300">
//               Send Email
//             </button>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Contact;



import React from "react";
import { motion } from "framer-motion";
import { 
  Phone, 
  Mail, 
  Clock, 
  MapPin, 
  MessageCircle, 
  Users, 
  Star, 
  Send,
  ArrowRight,
  HeadphonesIcon
} from "lucide-react";

const Contact = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Page Header */}
      <div className="w-full text-black py-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent mb-4"
        >
          Get In Touch
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.3 }} 
          className="mt-2 text-xl text-gray-600 max-w-2xl mx-auto"
        >
          We're here to assist you 24/7 with dedicated support and tailored solutions
        </motion.p>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        {/* Top Row - Contact Info & Map */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }} 
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20"
          >
            <div className="flex items-center mb-6">
              <div className="w-2 h-10 bg-blue-600 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Get In Touch</h2>
            </div>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Whether you have a question about services, pricing, need a demo, or anything else,
              our team is ready to answer all your questions.
            </p>

            <div className="space-y-5">
              {[
                { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                { icon: Mail, label: "Email", value: "support@example.com" },
                // { icon: Clock, label: "Office Hours", value: "Mon - Sat (10 AM - 7 PM)" },
                { icon: MapPin, label: "Address", value: "21, Business Tower, Raipur, India" }
              ].map((item, index) => (
                <div key={index} className="flex items-center p-4 rounded-xl bg-blue-50/50 hover:bg-blue-50 transition-colors duration-300">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                    <item.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{item.label}</p>
                    <p className="text-gray-600">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Map Section */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }} 
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20"
          >
            <div className="flex items-center mb-6">
              <div className="w-2 h-10 bg-blue-600 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Our Location</h2>
            </div>
            <div className="w-full h-96 rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3709.331520092972!2d81.62802867454435!3d21.251384180479867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd7bfa7e3c55%3A0xa85cfbaa7e76bc74!2sRaipur%2C%20Chhattisgarh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                className="rounded-2xl"
              ></iframe>
            </div>
          </motion.div>
        </div>

        {/* Middle Row - Contact Form & FAQ */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-blue-200 to-gray-200 rounded-2xl p-8 shadow-xl"
          >
            <div className="flex items-center mb-2">
              <MessageCircle className="w-8 h-8 text-black mr-3" />
              <h2 className="text-3xl font-bold text-black">Make Custom Request</h2>
            </div>
            <p className="text-gray-800 mb-6 ml-11">Send us your requirements and we'll get back to you shortly</p>
            
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  className="w-full p-4 rounded-xl bg-black/10 border border-black/20 text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-black/50 transition-all duration-300" 
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full p-4 rounded-xl bg-black/10 border border-black/20 text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-black/50 transition-all duration-300" 
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Phone Number" 
                  className="w-full p-4 rounded-xl bg-black/10 border border-black/20 text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-black/50 transition-all duration-300" 
                />
                <input 
                  type="text" 
                  placeholder="Subject" 
                  className="w-full p-4 rounded-xl bg-black/10 border border-black/20 text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-black/50 transition-all duration-300" 
                />
              </div>
              <textarea 
                placeholder="Your Message" 
                className="w-full p-4 rounded-xl bg-black/10 border border-black/20 text-black placeholder-black focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300 h-32 resize-none" 
              />
              <button 
                type="submit" 
                className="w-full bg-white text-black py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Request
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

          {/* FAQ Section */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20"
          >
            <div className="flex items-center mb-6">
              <div className="w-2 h-10 bg-blue-500 rounded-full mr-4"></div>
              <HeadphonesIcon className="w-8 h-8 text-blue-500 mr-3" />
              <h2 className="text-3xl font-bold text-gray-800">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-4">
              {[
                { q: "How can I contact support?", a: "You can reach our support team 24/7 via email or phone." },
                { q: "Where is your office located?", a: "Our office is located in Raipur, India." },
                { q: "Do you offer custom solutions?", a: "Yes, we provide fully customizable solutions for all clients." },
              ].map((faq, index) => (
                <div 
                  key={index} 
                  className="group border-l-4 border-blue-500 bg-gradient-to-r from-white to-blue-50/30 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <h3 className="font-bold text-gray-800 text-lg mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {faq.q}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Why Choose Us */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 border border-gray-300/50 p-6 rounded-2xl bg-white/70 backdrop-blur-sm"
        >
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Why Choose Us</h2>
          <p className="text-gray-600 text-center text-lg mb-10 max-w-4xl mx-auto">
            We are committed to delivering exceptional service and building lasting relationships with our clients
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Send, 
                title: "Fast Response", 
                description: "Our team responds quickly to all queries with priority support.",
                color: "from-blue-300 to-cyan-300"
              },
              { 
                icon: Users, 
                title: "Professional Team", 
                description: "We have highly skilled and experienced professionals.",
                color: "from-blue-300 to-cyan-300"
              },
              { 
                icon: Star, 
                title: "100% Satisfaction", 
                description: "We guarantee customer satisfaction with all our services.",
                color: "from-blue-300 to-cyan-300"
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="bg-gray-200/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
              <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-blue-200 to-gray-200 rounded-2xl p-12 shadow-2xl text-center"
        >
          <h2 className="text-4xl font-bold text-black mb-4">We Are Always Here To Help</h2>
          <p className="text-gray-800 text-lg leading-relaxed max-w-3xl mx-auto mb-8">
            Our mission is to deliver high-quality service with full transparency and integrity.
            We ensure every customer receives dedicated support and tailored solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-black text-white hover:text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Call Now: +91 98765 43210
            </button>
            <button className="border-2 border-gray-800 text-gray-800 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100/10 transform hover:scale-105 transition-all duration-300">
              Send Email
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;