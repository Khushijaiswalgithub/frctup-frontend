import React from "react";
import logo from "../assets/logo.webp";

// ... existing code ...
function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Top area */}
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
        {/* Logo + about */}
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full overflow-hidden bg-white flex items-center justify-center flex-shrink-0">
            <img src={logo} alt="FRCT Logo" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-3">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold">
              Fast Relief Charitable Trust
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed">
              सर्वजन का, सर्वजन के लिए, सर्वजन के द्वारा – FRCT का उद्देश्य
              जरूरतमंदों की आर्थिक, शैक्षणिक एवं सामाजिक सहायता करना है।
            </p>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-base sm:text-lg md:text-xl font-semibold mb-4">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm sm:text-base md:text-lg text-gray-200">
            <li>Member List</li>
            <li>Registration</li>
            <li>Death Sahyog</li>
            <li>Niyamawali</li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="space-y-3">
          <h4 className="text-base sm:text-lg md:text-xl font-semibold mb-1">
            Contact Us
          </h4>
          <p className="text-sm sm:text-base md:text-lg text-gray-200">
            Helpline: <span className="font-semibold">+91 9044756701</span>
          </p>
          <p className="text-sm sm:text-base md:text-lg text-gray-200">
            Email: <span className="font-semibold">frctup@gmail.com</span>
          </p>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed">
            Head office: Village- Natwa, Post- Banspar Baijauli,
            District- Maharajganj (UP) - 273303
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#3a3a3a]">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs sm:text-sm md:text-base text-gray-200">
          <p>
            © {new Date().getFullYear()} Fast Relief Charitable Trust. All
            rights reserved.
          </p>
          <p>Designed &amp; developed by Khushi Jaiswal.</p>
        </div>
      </div>
    </footer>
  );
}
// ... existing code ...
export default Footer;
