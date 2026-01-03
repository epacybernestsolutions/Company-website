import React from "react";
import { motion } from "framer-motion";
import { Linkedin, Mail, Award } from "lucide-react";

const FOUNDER_IMAGE =
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_69411e7b9b078744692ce16d/57f0f75bb_IMG_20251202_190747.jpg";

const TEAM_IMAGE =
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_69411e7b9b078744692ce16d/301c8c457_image.png";

const team = [
  {
    name: "Prashanth Reddy Bheemreddy",
    role: "Founder, Managing Director & Chief Technology Strategist",
    image: FOUNDER_IMAGE,
    experience: "10+ Years",
    bio: "Visionary leader with over a decade of experience in software systems, embedded technologies, AI-driven platforms, enterprise IT, and innovation leadership.",
    isFounder: true,
  },
  {
    name: "Sriram Posimsetti",
    role: "AI Engineer, Technical Expert & Growth Manager",
    image: TEAM_IMAGE,
    experience: "2+ Years",
    bio: "Dynamic professional specializing in AI engineering, full-stack development, solution architecture, and technical marketing, driving both innovation and business growth.",
    isFounder: false,
  },
];

export default function TeamSection() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Meet Our Leadership
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Driven by passion and expertise, our team brings together decades of
            experience in technology and innovation.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20">
                {/* Founder Badge */}
                {member.isFounder && (
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    Founder
                  </div>
                )}

                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

                  {/* Experience Badge */}
                  <div className="absolute bottom-4 left-4 px-3 py-1 bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 rounded-full">
                    <span className="text-sm font-medium text-cyan-400">
                      {member.experience} Experience
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-cyan-400 mb-4">
                    {member.role}
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {member.bio}
                  </p>

                  {/* Social Links */}
                  <div className="flex gap-3 mt-6">
                    <button
                      type="button"
                      className="w-10 h-10 rounded-full bg-slate-700/50 hover:bg-cyan-500/20 border border-slate-600 hover:border-cyan-500/50 flex items-center justify-center transition-colors"
                    >
                      <Linkedin className="w-4 h-4 text-slate-400 hover:text-cyan-400" />
                    </button>
                    <button
                      type="button"
                      className="w-10 h-10 rounded-full bg-slate-700/50 hover:bg-cyan-500/20 border border-slate-600 hover:border-cyan-500/50 flex items-center justify-center transition-colors"
                    >
                      <Mail className="w-4 h-4 text-slate-400 hover:text-cyan-400" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
