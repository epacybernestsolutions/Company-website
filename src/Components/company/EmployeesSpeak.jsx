import React from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

import priya from "../../assets/priya.jpg";
import raj from "../../assets/raj.jpg";
import hari from "../../assets/hari.jpg";
import sankar from "../../assets/sankar.jpg";
import ganesh from "../../assets/ganesh.jpg";
import ram from "../../assets/ram.jpg";

// Background image for entire section
import teamBg from "../../assets/teamwork.jpg";

const employees = [
  {
    name: "Priya Sable",
    role: "ML Engineer",
    img: priya,
    bg: "from-white/80 to-cyan-50/80",
    text:
      "At EPA-Cybernest, I work on impactful machine learning projects that push me to innovate and grow. The collaborative culture and exposure to real-world problems have helped me strengthen my analytical thinking and model development skills.",
  },
  {
    name: "Raj Sharma",
    role: "AI Researcher",
    img: raj,
    bg: "from-white/80 to-sky-50/80",
    text:
      "The freedom to explore ideas and contribute to advanced AI research is what makes EPA-Cybernest special. I’ve learned to translate theoretical concepts into practical AI solutions with strong team support.",
  },
  {
    name: "Hari Krishna Busgani",
    role: "Software Developer",
    img: hari,
    bg: "from-white/80 to-indigo-50/80",
    text:
      "From design to deployment, I get full exposure to the product lifecycle here. The mentorship and peer learning environment have helped me become a more confident and efficient software engineer.",
  },
  {
    name: "Gowri Sankar Malli",
    role: "Full-Stack Developer",
    img: sankar,
    bg: "from-white/80 to-violet-50/80",
    text:
      "Working as a full-stack developer at EPA-Cybernest allows me to build scalable systems while keeping user experience at the center. Every project motivates me to push my technical boundaries.",
  },
  {
    name: "Yesu Ganesh Polisetti",
    role: "Java Developer",
    img: ganesh,
    bg: "from-white/80 to-amber-50/80",
    text:
      "The enterprise-level Java projects here have sharpened my coding discipline and architecture understanding. The team always encourages best practices and clean design.",
  },
  {
    name: "Sriram Posimsetti",
    role: "Frontend & AI Developer",
    img: ram,
    bg: "from-white/80 to-cyan-100/80",
    text:
      "EPA-Cybernest gives me the opportunity to merge modern UI design with AI features. It’s exciting to work on innovative products while continuously learning new technologies.",
  },
];

export default function EmployeeTestimonials() {
  return (
    <section
      className="relative py-24 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${teamBg})` }}
    >
      {/* Ice-blue overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/90 via-sky-100/85 to-indigo-100/90" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">
            EMPLOYEE TESTIMONIALS
          </h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto mt-4 rounded" />
          <p className="text-slate-700 mt-5 max-w-3xl mx-auto text-sm">
            Our people are the driving force behind EPA-Cybernest. Here’s what
            they share about their growth, innovation, and experience with us.
          </p>
        </div>

        {/* Testimonials */}
        <div className="space-y-12">
          {employees.map((emp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`bg-gradient-to-br ${emp.bg} rounded-2xl p-8 shadow-2xl backdrop-blur-md`}
            >
              <div className="flex flex-col md:flex-row gap-6 items-start">

                {/* Image */}
                <img
                  src={emp.img}
                  alt={emp.name}
                  className="w-32 h-32 rounded-xl object-cover shadow-lg border-2 border-white"
                />

                {/* Content */}
                <div className="flex-1">
                  <h4 className="text-cyan-700 font-semibold text-lg">
                    {emp.name}
                  </h4>
                  <p className="text-sm font-semibold text-slate-800 mb-3">
                    {emp.role}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {emp.text}
                  </p>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mt-2 md:mt-0">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
