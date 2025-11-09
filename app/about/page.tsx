"use client";

import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Link from "next/link";

export default function AboutPage() {
  const team = [
    {
      name: "Ghenaissa Marie Mundia",
      role: "Chief Executive Officer",
      image: "/team/ggg.jpg",
      desc: "Guides TechyMart’s overall vision and strategy to bring innovation and growth to the tech retail space.",
    },
    {
      name: "Kevin Karl Villacorta",
      role: "Operations Manager",
      image: "/team/kevin.jpg",
      desc: "Oversees operations, supply chain, and logistics, ensuring the seamless delivery of TechyMart’s services.",
    },
    {
      name: "Jashen Loberanes",
      role: "Sales & Data Analyst",
      image: "/team/jashen.jpg",
      desc: "Analyzes sales data and market trends to support data-driven decisions that drive company performance.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient from-blue-100 to-gray-100">
        <Navbar />
      {/* Hero Section */}     
      <section className="pt-28 pb-16 text-center">
        <h2 className="text-4xl font-bold text-blue-800 mb-4">
          About TechyMart
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          We are a modern tech retail company dedicated to providing quality
          gadgets and data-driven solutions that make technology simple and
          accessible for everyone.
        </p>
      </section>

      {/* Team Section */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h3 className="text-3xl font-semibold text-center text-blue-700 mb-10">
          Meet Our Team
        </h3>

        <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-3">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative w-36 h-36 mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="rounded-full object-cover border-4 border-blue-500"
                />
              </div>
              <h4 className="text-lg font-semibold text-gray-800">
                {member.name}
              </h4>
              <p className="text-blue-600 text-sm font-medium mb-2">
                {member.role}
              </p>
              <p className="text-gray-600 text-sm">{member.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
