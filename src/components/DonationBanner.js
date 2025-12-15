
import React from "react";
import donationBg from "../assets/donation.jpeg";

// ... existing code ...
// ... existing code ...
function DonationBanner() {
  return (
    
    <section
      className="relative min-h-[70vh] bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${donationBg})` }}
    >
      {/* Dark brown overlay so text is readable, image stays in background */}
      <div className="absolute inset-0 bg-[#4b1d19]/65" />

      <div className="relative max-w-5xl mx-auto px-4 py-28 sm:py-32 md:py-44 text-center text-white">
        <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-relaxed md:leading-tight mb-8 sm:mb-10">
          FRCT का रजिस्ट्रेशन कर चुके सम्मानित सदस्य के लिए ट्रस्ट को 50 रूपए
          वार्षिक दान करें।
        </h2>
        <p className="text-base sm:text-lg md:text-xl leading-relaxed md:leading-relaxed mb-8 sm:mb-10">
          <span className="block">NAME - FAST RELIEF CHARITABLE TRUST</span>
          <span className="block">ACCOUNT No - 44404849629</span>
          <span className="block">IFSC - SBIN0001147</span>
          <span className="block">BRANCH - MAHARAJGANJ</span>
        </p>

        <button className="inline-flex items-center justify-center px-10 sm:px-12 py-3.5 rounded-full bg-[#ffca28] text-black text-base md:text-lg font-semibold shadow-md hover:bg-[#ffd95a] transition-colors">
          REGISTER NOW
        </button>
      </div>

      {/* small white strip at bottom similar to reference */}
      <div className="h-3 bg-white" />
    </section>
  );
}

// ... existing code ...

export default DonationBanner;