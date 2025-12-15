
import React from "react";

const steps = [
  "Google Crome/अन्य किसी भी ब्राउजर पर जाकर frctup.com वेबसाइट ओपन करें।",
  "वेबसाइट के फ्रंट पेज पर (नीचे दिए गए) जारी FAST RELIEF CHARITABLE TRUST के खाते में 50 रुपए Google pay/Phone pay/net banking से भेजकर ट्रस्ट को वार्षिक दान करें।",
  "ट्रस्ट के खाते में 50 रुपए वार्षिक दान भेजकर TRANSACTION ID लिख लें एवं ट्रांजेक्शन स्क्रीन शॉट ले लें।",
  "वेबसाइट पर REGISTRATION को क्लिक कर अंग्रेजी अक्षर में रजिस्ट्रेशन फॉर्म भरें।",
  "50 रुपए ट्रांजेक्शन का TRANSACTION ID भरें।",
  "रजिस्ट्रेशन फॉर्म के अंतिम चरण में रिसिप्ट अपलोड पर जाकर ट्रांजेक्शन स्क्रीन शॉट गैलरी से सलेक्ट कर अपलोड करें।",
  "घोषणा को ✅ क्लिक कर REGISTER बटन को क्लिक करें।",
  "आपका रजिस्ट्रेशन हो जाएगा।",
  "किसी भी प्रकार की समस्या होने पर हेल्पलाइन नंबर 9044756701 संपर्क करें।",
];

// ... existing code ...
// ... existing code ...
function RegistrationStepsSection() {
  return (
    <section className="bg-[#f7f0df] py-16 sm:py-20 md:py-24 mt-6 sm:mt-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-8 sm:gap-10 md:gap-16">
        {/* Left side (account info + QR + button) */}
        <div className="w-full md:w-5/12 text-center md:text-left">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#2f3a33] mb-5 sm:mb-6 leading-snug">
            FRCT का सदस्य कैसे बने?
          </h2>

          <div className="text-base sm:text-base md:text-lg text-gray-700 space-y-2 mb-7 leading-loose tracking-wide">
            <p>NAME – FAST RELIEF CHARITABLE TRUST</p>
            <p>ACCOUNT NO – 44404849629</p>
            <p>IFSC – SBIN0001147</p>
            <p>BRANCH – SBI MAHARAJGANJ</p>
          </div>

          <p className="text-base sm:text-base md:text-lg text-gray-700 font-semibold mb-5 tracking-wide">
            OR
          </p>

          <div className="w-full max-w-xs bg-white rounded-3xl shadow-md overflow-hidden mx-auto md:mx-0">
            <div className="bg-[#4b1d19] text-white text-center py-2 text-sm sm:text-base md:text-lg font-semibold tracking-wide">
              SCAN &amp; PAY
            </div>
            <div className="p-5 flex items-center justify-center">
              <img
                src="https://www.frctup.com/assets/img/nqrcode.png"
                alt="QR Code"
                className="w-48 h-48 sm:w-52 sm:h-52 object-cover"
              />
            </div>
          </div>

          <button className="mt-7 inline-flex items-center justify-center px-8 sm:px-10 py-3 rounded-full bg-[#ffca28] text-black text-base sm:text-base md:text-lg font-semibold shadow-md hover:bg-[#ffd95a] transition-colors tracking-wide">
            REGISTER NOW
          </button>
        </div>

        {/* Right side steps */}
        <div className="w-full md:w-7/12">
          <div className="space-y-4 sm:space-y-5">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl sm:rounded-3xl shadow-sm px-5 sm:px-6 md:px-7 py-3.5 sm:py-4 md:py-4.5 text-base sm:text-base md:text-lg leading-loose sm:leading-relaxed md:leading-relaxed text-gray-700 tracking-wide text-center md:text-left"
              >
                {step}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
// ... existing code ...
// ... existing code ...
export default RegistrationStepsSection;