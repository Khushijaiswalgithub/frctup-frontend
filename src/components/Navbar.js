import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.webp";

const navLinks = [
  { label: "Member List", to: "/member-list" },
  { label: "Beti Vivah Sahyog Suchi", to: "/beti-vivah-sahyog-suchi" },
  { label: "Varshik Dan Suchi", to: "/varshik-dan-suchi" },
  { label: "Death Sahyog", to: "/death-sahyog" },
  { label: "Registration", to: "/registration" },
  { label: "Niyamawali", to: "/niyamawali" },
  { label: "Sahyog Aavedan", to: "/sahyog-aavedan" },
  { label: "Aavedan Suchi", to: "/aavedan-suchi" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full shadow">
      {/* Top bar: logo + info + actions */}
      <div className="bg-white">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 py-3 px-4 text-xs md:text-sm text-gray-700">
          {/* Logo + title */}
          <div className="flex items-center gap-3">
            <div className="h-14 w-14 rounded-full bg-yellow-400 flex items-center justify-center overflow-hidden">
              <img
                src={logo}
                alt="FRCT Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm md:text-base">
                Fast Relief Charitable Team
              </span>
              <span className="text-[11px] text-gray-500">
                Help The Helpless
              </span>
            </div>
          </div>

          {/* Right: mobile menu button + desktop actions */}
          <div className="flex items-center gap-3">
            {/* Mobile hamburger */}
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-gray-300"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              <span className="text-lg">{isMenuOpen ? "✕" : "☰"}</span>
            </button>

            {/* Desktop actions */}
            <div className="hidden md:flex items-center gap-6">
              <button className="inline-flex items-center gap-2 bg-yellow-400 text-black text-xs font-semibold px-4 py-2 rounded-full">
                <span>♥</span>
                <span>Register Now</span>
              </button>

              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 text-[11px] md:text-xs">
                <div className="flex items-center gap-1">
                  <span className="font-semibold">Helpline:</span>
                  <span>+91 9044756701</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold">Email:</span>
                  <span>frctup@gmail.com</span>
                </div>
                <div className="flex items-center gap-1 max-w-xs">
                  <span className="font-semibold">Head office:</span>
                  <span>
                    Village- Natwa, Post- Banspar Baijauli, District- Maharajganj
                    (UP)
                  </span>
                </div>
              </div>

              <Link
                to="/login"
                className="bg-yellow-400 text-black text-sm font-semibold px-5 py-2"
              >
                LOGIN
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile nav menu (drops below white bar) */}
      <nav
        className={`md:hidden bg-[#4b1d19] text-white overflow-hidden transition-[max-height] duration-300 ${
          isMenuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-4 pb-3 text-xs">
          {navLinks.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 border-b border-[#6c2c24] last:border-b-0"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Desktop nav bar (brown strip with links) */}
      <nav className="hidden md:block bg-[#4b1d19] text-white">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4">
          <ul className="flex flex-wrap gap-3 md:gap-6 text-xs md:text-sm">
            {navLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="inline-block py-3 border-b-2 border-transparent hover:border-yellow-400 transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;