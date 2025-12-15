import React, { useState, useEffect } from "react";

const leaders = [
  {
    id: 1,
    name: "Pramod Gupta",
    phone: "9598228830",
    role: "प्रदेश उपाध्यक्ष",
    image: "https://www.frctup.com/assets/img/team/papu.jpeg",
  },
  {
    id: 2,
    name: "Om Prakash",
    phone: "8009166680",
    role: "प्रदेश मीडिया प्रभारी",
    image: "https://www.frctup.com/assets/img/team/satyaveer.jpeg",
  },
  {
    id: 3,
    name: "Lakkush Verma",
    phone: "9235665352",
    role: "प्रदेश संयुक्त मंत्री",
    image: "https://www.frctup.com/assets/img/team/yasvan.jpeg",
  },
  {
    id: 4,
    name: "Pappu Paswan",
    phone: "9453224844",
    role: "प्रदेश आईटी सेल प्रभारी",
    image: "https://www.frctup.com/assets/img/team/Slide6.jpg",
  },
  {
    id: 5,
    name: "Demo Leader 5",
    phone: "9876543211",
    role: "प्रदेश कार्यकर्ता",
    image: "https://www.frctup.com/assets/img/team/Slide10.jpg",
  },
  {
    id: 6,
    name: "Demo Leader 6",
    phone: "9876543212",
    role: "प्रदेश कार्यकर्ता",
    image: "https://www.frctup.com/assets/img/team/papu.jpeg",
  },
  {
    id: 5,
    name: "Demo Leader 7",
    phone: "9876543211",
    role: "प्रदेश कार्यकर्ता",
    image: "https://www.frctup.com/assets/img/team/somesh.jpeg",
  },
  {
    id: 6,
    name: "Demo Leader 8",
    phone: "9876543212",
    role: "प्रदेश कार्यकर्ता",
    image: "https://www.frctup.com/assets/img/team/shripal.jpeg",
  },
];


function LeadersCarousel() {
  const [visiblePerSlide, setVisiblePerSlide] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width < 640) {
        // mobile: 1 card
        setVisiblePerSlide(1);
      } else if (width < 1024) {
        // tablet: 2 cards
        setVisiblePerSlide(2);
      } else {
        // desktop: 4 cards
        setVisiblePerSlide(4);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalSlides = Math.ceil(leaders.length / visiblePerSlide);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(id);
  }, [totalSlides]);

  const getSlideMembers = (slideIndex) => {
    const start = slideIndex * visiblePerSlide;
    const end = start + visiblePerSlide;
    return leaders.slice(start, end);
  };

  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">
            प्रदेश पदाधिकारी
          </h2>
        </div>

        {/* Slider */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div
                  key={slideIndex}
                  className="w-full flex justify-center gap-4 sm:gap-6 lg:gap-8 flex-shrink-0 px-2"
                >
                  {getSlideMembers(slideIndex).map((leader) => (
                    <div
                      key={leader.id}
                      className="flex flex-col items-center text-center flex-1 basis-0 max-w-[260px]"
                    >
                      <div className="w-full h-56 md:h-72 bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                        <img
                          src={leader.image}
                          alt={leader.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="mt-4 bg-[#203731] text-white px-4 py-3 rounded-2xl w-full">
                        <h3 className="text-base sm:text-lg md:text-xl font-semibold leading-tight">
                          {leader.name}
                        </h3>
                        <p className="text-sm sm:text-base leading-tight mt-1">
                          {leader.phone}
                        </p>
                        <p className="text-xs sm:text-sm md:text-base mt-1">
                          {leader.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 w-2 rounded-full border border-[#203731] transition-colors ${
                  currentSlide === index ? "bg-[#203731]" : "bg-transparent"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeadersCarousel;