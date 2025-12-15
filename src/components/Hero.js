import React from "react";
import heroimg3 from "../assets/heroimg3.avif";

function Hero() {
  return (
    <section className="bg-[#1f2b28] text-white pt-10 pb-0 md:py-0">
      <div className="w-full flex flex-col md:flex-row min-h-screen md:h-[calc(100vh-140px)]">
        {/* Left text side */}
        <div className="w-full md:w-5/12 flex flex-col justify-center py-4 md:py-8 px-6 md:px-8 lg:px-16 hero-text-animate">
          <p className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
            <span className="block text-white">सर्वजन का</span>
            <span className="block mt-3 text-yellow-400">सर्वजन के लिए</span>
            <span className="block mt-3 text-yellow-400">सर्वजन के द्वारा</span>
          </p>

          <p className="mt-6 text-xs md:text-sm text-gray-200 max-w-md">
            द्वरा संचालित- फार्स रिलीफ चैरिटेबल ट्रस्ट, रजिस्ट्रेशन नं० 37/2025
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-yellow-400 text-black px-6 py-2 text-sm font-semibold rounded-full hover:bg-yellow-300 transition-colors">
              Register Now
            </button>
            <button className="border border-yellow-400 text-yellow-400 px-6 py-2 text-sm font-semibold rounded-full hover:bg-yellow-400 hover:text-black transition-colors">
              Learn More
            </button>
          </div>
        </div>

        {/* Right image side */}
        <div className="w-full md:w-7/12 h-64 sm:h-72 md:h-full relative overflow-hidden mt-auto md:mt-0">
          <img
            src={heroimg3}
            alt="FRCT event"
            className="w-full h-full object-cover hero-image-zoom"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;