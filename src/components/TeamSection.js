import React from "react";

const teamMembers = [
  {
    id: 1,
    name: "Rahul Verma",
    phone: "9876543210",
    role: "संस्थापक",
    image: "https://www.frctup.com/assets/img/team/mverma.png",
  },
  {
    id: 2,
    name: "Ankit Singh",
    phone: "9876501234",
    role: "सह संस्थापक",
    image: "https://www.frctup.com/assets/img/team/Slide5.png",
  },
  {
    id: 3,
    name: "Amit Sharma",
    phone: "9876012345",
    role: "सह संस्थापक",
    image: "https://www.frctup.com/assets/img/team/Slide3.png",
  },
  {
    id: 4,
    name: "Priya Kumar",
    phone: "9876123450",
    role: "सह संस्थापक",
    image: "https://www.frctup.com/assets/img/team/Slide4.png",
  },
  {
    id: 5,
    name: "Neha Yadav",
    phone: "9876234501",
    role: "सह संस्थापक",
    image: "https://www.frctup.com/assets/img/team/Slide8.png",
  },
];

function TeamSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Headings */}
        <div className="text-center mb-10">
          <p className="text-xl md:text-2xl font-semibold mb-1">
            प्रदेश कोर टीम
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">
            Meet Our Experience &amp; Expert Team
          </h2>
        </div>

        
        
        {/* Team cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 justify-items-center">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group flex flex-col items-center text-center w-full max-w-xs md:w-48 lg:w-48 transform transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="w-full h-72 md:h-80 lg:h-80 bg-[#ffe0b2] rounded-t-full rounded-b-3xl overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 space-y-1">
                <h3 className="text-base md:text-lg font-semibold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-700">{member.phone}</p>
                <p className="text-xs md:text-sm text-gray-600">
                  ({member.role})
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default TeamSection;