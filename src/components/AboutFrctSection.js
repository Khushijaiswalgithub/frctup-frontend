
// ... existing code ...
import React, { useEffect, useRef } from "react";
import logo from "../assets/logo.webp";
import about from "../assets/about.webp";

const mainPoints = [
  "👉फास्ट रिलीफ चैरिटेबल टीम की स्थापना 31 अक्टूबर 2024 को हुई।",
  "👉 FRCT प्रोफेशन या व्यवसाय की भावना से ऊपर उठकर 18 वर्ष से लेकर 65 वर्ष उम्र तक के सर्वजन के लिए कार्य करती है।",
  "👉इसका मुख्य कार्य 65 वर्ष उम्र तक के FRCT के किसी वैधानिक सदस्य की दुखद निधन हो जाए तो सीधे उसके नॉमिनी के बैंक खाते में FRCT से जुड़े प्रत्येक सदस्य न्यूनतम 50 रुपए की धनराशि भेजते हैं। इस प्रकार FRCT की स्थापना सर्वजन का सर्वजन के लिए सर्वजन के द्वारा टीम से जुड़े सदस्यों की दुखद निधन पर उनके परिवार को 50 लाख रुपए तक का आर्थिक सहायता प्रदान करने हेतु हुई है।",
  "👉FRCT के वैधानिक सदस्य के बेटी की शादी में FRCT के प्रत्येक सदस्य सीधे एक बेटी के माता-पिता के बैंक खाते में न्यूनतम 5 रुपए का आर्थिक सहयोग भेजते हैं। FRCT के वैधानिक सदस्य के बेटी की शादी में 5 लाख रूपए तक आर्थिक सहयोग कराने का लक्ष्य बनाया गया है।",
];

const moreText = `हम सदैव पारदर्शी व्यवस्था एवं सेवा भाव के लिए दृढ़संकल्पित हैं। इसके साथ साथ FRCT से जुड़े हुए सभी सदस्य वर्ष में सिर्फ एक बार 50 रुपए सीधे “FAST RELIEF CHARITABLE TRUST” के खाते में दान करेंगे। ट्रस्ट के खाते में प्राप्त दान राशि से उत्तर प्रदेश में मेधावी गरीब/विकलांग/अनाथ छात्र छात्राओं के लिए शिक्षण शुल्क व कॉपी किताब की व्यवस्था, मेधावी छात्र छात्राओं के लिए विभिन्न प्रतियोगी परीक्षाओं की बेहतर तैयारी हेतु निःशुल्क कोचिंग संस्थान की व्यवस्था, यदि कोई गरीब व्यक्ति पैसे के अभाव में उचित इलाज नहीं करा पा रहा है तो सीधे हॉस्पिटल को इलाज खर्च देने की व्यवस्था, गरीब बस्तियों में कम्बल वितरण, गरीब बस्तियों में कपड़ा वितरण, विकलांग बच्चों के लिए उपकरण व रोजगार हेतु आर्थिक मदद, अनाथ बच्चों के रोजगार हेतु आर्थिक मदद, वृक्षारोपण, आवश्यकतानुसार कैंप लगाकर शुद्ध पेय जल व भोजन वितरण इत्यादि किया जायेगा।`;

function AboutFrctSection() {
  const imageContainerRef = useRef(null);

  useEffect(() => {
    const el = imageContainerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("about-image-animate");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#fffaf0] py-16">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-10 md:gap-16 items-center">
        {/* Left image + circular logo */}
        <div className="w-full md:w-5/12 flex justify-center">
          <div ref={imageContainerRef} className="relative w-full max-w-lg">
            {/* Main rectangle image (no 'Help For Helpless' text) */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-md">
              <img
                src={about}
                alt="FRCT support"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Circular overlay card */}
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-40 h-40 md:w-44 md:h-44 bg-white rounded-full shadow-lg flex items-center justify-center">
              <div className="w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-white bg-white">
                <img
                  src={logo}
                  alt="FRCT Logo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right text side */}
        <div className="w-full md:w-7/12 mt-24 md:mt-0 md:pl-6 lg:pl-10">
          <p className="text-base sm:text-lg md:text-xl font-semibold text-[#ff9800] mb-2 tracking-wide">
            फास्ट रिलिफ चैरिटेबल टीम
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-snug mb-4 tracking-wide">
            फास्ट रिलिफ चैरिटेबल टीम (FRCT) क्या है
            <span className="text-red-500"> ?</span>
          </h2>

          <ul className="space-y-3 text-xs sm:text-sm md:text-base text-gray-700 mb-5 leading-relaxed tracking-wide">
            {mainPoints.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p className="text-xs sm:text-sm md:text-base text-gray-700 mb-6 whitespace-pre-line leading-relaxed tracking-wide">
            {moreText}
          </p>

          <button className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#ffca28] text-black text-sm md:text-base font-semibold shadow-md hover:bg-[#ffd95a] transition-colors tracking-wide">
            READ MORE
          </button>
        </div>
      </div>
    </section>
  );
}

export default AboutFrctSection;