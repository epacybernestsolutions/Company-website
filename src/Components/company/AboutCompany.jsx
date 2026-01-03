import React from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  ShieldCheck,
  Users,
  TrendingUp,
  Layers,
  Zap,
  CheckCircle,
  BookOpen,
  GraduationCap,
  Code2,
  Cloud,
} from "lucide-react";

import centerIllustration from "../../assets/logo.png";
import innovationIllustration from "../../assets/innovation.avif";
import excellenceIllustration from "../../assets/excellence.avif";
import teamworkIllustration from "../../assets/teamwork.jpg";

export default function AboutCompany() {
  return (
    <section className="bg-white">

      {/* =====================================================
          HERO / INTRO
      ===================================================== */}
      <div className="bg-gradient-to-br from-cyan-50 to-indigo-100 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6"
          >
            EPA-Cybernest Solutions Pvt. Ltd.
          </motion.h1>

          <p className="text-cyan-700 font-semibold mb-6">
            “Empowering Progress through Excellence & Innovation”
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-8"
          >
            <motion.img
              src={centerIllustration}
              alt="EPA Cybernest"
              className="w-full max-w-xs bg-white p-5 rounded-2xl shadow-xl"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          <p className="text-slate-700 max-w-3xl mx-auto leading-relaxed mb-3">
            Founded in 2025, EPA-Cybernest Solutions Private Limited is a dynamic
            technology startup delivering intelligent IT solutions, AI-powered
            platforms, research support, and industry-ready digital products.
          </p>

          <p className="text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We specialize in software development, PhD assistance, research paper
            writing, technical training, cloud solutions, and emerging technology
            consulting to empower individuals, startups, and enterprises.
          </p>
        </div>
      </div>

      {/* =====================================================
          SMARTER TOMORROW
      ===================================================== */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-semibold text-slate-900 mb-4">
            Building a Smarter Tomorrow
          </h2>
          <p className="text-slate-600 leading-relaxed mb-3">
            At EPA-Cybernest, we blend innovation with practicality to help our
            clients embrace digital transformation and achieve sustainable
            growth in a competitive world.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Our solutions are crafted to be scalable, secure, and future-ready,
            ensuring long-term value for businesses and researchers alike.
          </p>
        </motion.div>

        <motion.img
          src={innovationIllustration}
          alt="Innovation"
          className="w-full max-w-md mx-auto rounded-xl"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      {/* =====================================================
          EMPOWERING BUSINESSES
      ===================================================== */}
      <div className="bg-gradient-to-r from-slate-50 to-cyan-50 py-16">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

          <motion.img
            src={teamworkIllustration}
            alt="Teamwork"
            className="w-full max-w-md mx-auto rounded-xl shadow-lg"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-semibold text-slate-900 mb-4">
              Empowering Through Technology & Knowledge
            </h2>

            <ul className="space-y-3 text-slate-700">
              <li>✔ IT Solutions & Custom Software Development</li>
              <li>✔ AI, ML & Data Science Applications</li>
              <li>✔ PhD Assistance & Research Guidance</li>
              <li>✔ Research Paper Writing & Publications</li>
              <li>✔ Technical & Corporate Training Programs</li>
              <li>✔ Cloud, Web & Enterprise Solutions</li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* =====================================================
          COMMITMENT TO EXCELLENCE
      ===================================================== */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-semibold text-slate-900 mb-4">
            Commitment to Excellence
          </h2>

          <p className="text-slate-600 leading-relaxed mb-3">
            Our culture is driven by quality, integrity, and innovation. Every
            solution we deliver follows strict standards of performance,
            security, and reliability.
          </p>
          <p className="text-slate-600 leading-relaxed">
            We believe in long-term partnerships built on trust, transparency,
            and measurable success.
          </p>
        </motion.div>

        <motion.img
          src={excellenceIllustration}
          alt="Excellence"
          className="w-full max-w-md mx-auto rounded-xl"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      {/* =====================================================
          DRIVING INNOVATION
      ===================================================== */}
      <div className="bg-gradient-to-br from-indigo-50 to-cyan-100 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6 text-center"
        >
          <h2 className="text-3xl font-semibold text-slate-900 mb-4">
            Driving Innovation Forward
          </h2>

          <p className="text-slate-700 leading-relaxed">
            By continuously adopting modern tools, AI-driven approaches, and
            research-oriented development, EPA-Cybernest enables clients to stay
            ahead in a rapidly evolving digital ecosystem.
          </p>
        </motion.div>
      </div>

      {/* =====================================================
          OUR FOCUS
      ===================================================== */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Our Focus Areas
            </h2>
            <p className="text-slate-500 text-sm">
              Key pillars that define EPA-Cybernest
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Cpu,
                title: "Technology Leadership",
                text: "Adopting cutting-edge tools to deliver future-ready solutions.",
              },
              {
                icon: ShieldCheck,
                title: "Quality & Reliability",
                text: "Secure, scalable, and high-performance systems you can trust.",
              },
              {
                icon: TrendingUp,
                title: "Results Orientation",
                text: "Driving measurable impact for business and research success.",
              },
              {
                icon: Users,
                title: "Expert Team",
                text: "Engineers, researchers, and mentors with strong domain skills.",
              },
              {
                icon: Layers,
                title: "Structured Process",
                text: "Disciplined execution with transparency and governance.",
              },
              {
                icon: Zap,
                title: "Innovative Culture",
                text: "A collaborative environment that fuels creativity.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 text-white">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}
      <div className="bg-gradient-to-r from-cyan-600 to-indigo-600 py-16">
        <div className="max-w-6xl mx-auto px-6 text-white">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Why Choose EPA-Cybernest?</h2>
            <div className="w-16 h-1 bg-white mx-auto rounded" />
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Customer-First Approach",
                text: "We prioritize client success with transparent delivery.",
              },
              {
                title: "Research & Innovation",
                text: "Strong focus on PhD guidance and paper publications.",
              },
              {
                title: "Industry-Ready Training",
                text: "Skill-oriented programs for students and professionals.",
              },
              {
                title: "24/7 Support",
                text: "Always available to assist your technical needs.",
              },
              {
                title: "Responsive Solutions",
                text: "Optimized experiences across all devices.",
              },
              {
                title: "Modern Technologies",
                text: "AI, Cloud, Web, and Enterprise systems at scale.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-full border border-white">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{item.title}</h4>
                  <p className="text-sm text-cyan-100">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
