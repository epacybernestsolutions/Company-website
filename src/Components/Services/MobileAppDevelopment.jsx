import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import centerImg from "../../assets/mobile-center.webp";
import mobileImg1 from "../../assets/mobile-1.webp";
import mobileImg2 from "../../assets/mobile-2.webp";

export default function MobileAppDevelopment() {
  return (
    <section className="bg-[#faf7f2]">

      {/* ================= HERO SECTION (ONLY ONCE) ================= */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              MOBILE APPLICATION SERVICES
            </h1>
            <div className="flex justify-center mb-6">
              <span className="h-[2px] w-24 bg-cyan-500 relative">
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-cyan-500 rotate-45" />
              </span>
            </div>
            <p className="text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Mobile applications empower businesses with seamless digital
              experiences, stronger brand loyalty, and higher engagement.
              We design and develop high-performance mobile apps for Android,
              iOS, and cross-platform needs with intuitive UI and secure backend.
            </p>
          </motion.div>

          {/* Layout */}
          <div className="grid lg:grid-cols-3 gap-12 items-center">

            {/* Left */}
            <div className="space-y-16">
              {[
                {
                  title: "iOS App Development",
                  desc:
                    "Build feature-rich, secure iOS apps using Swift and Apple ecosystem for seamless performance.",
                },
                {
                  title: "Android App Development",
                  desc:
                    "Create scalable Android apps with Kotlin/Java, smooth UI, and optimized performance.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-2xl shadow-md"
                >
                  <h3 className="text-lg font-bold text-cyan-600 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4">
                    {item.desc}
                  </p>
                  <button className="bg-cyan-500 text-white px-5 py-2 rounded-full text-xs font-semibold">
                    READ MORE
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Center Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <img
                src={centerImg}
                alt="Mobile apps"
                className="max-w-xs md:max-w-sm lg:max-w-md"
              />
            </motion.div>

            {/* Right */}
            <div className="space-y-16">
              {[
                {
                  title: "iPad Development",
                  desc:
                    "Optimized iPad apps with rich UX and performance for enterprise and business users.",
                },
                {
                  title: "Game Development",
                  desc:
                    "High-performance mobile games with immersive UI and cross-platform experience.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-2xl shadow-md"
                >
                  <h3 className="text-lg font-bold text-cyan-600 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4">
                    {item.desc}
                  </p>
                  <button className="bg-cyan-500 text-white px-5 py-2 rounded-full text-xs font-semibold">
                    READ MORE
                  </button>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* ================= OUR PROFICIENCY ================= */}
      <div className="bg-cyan-500 py-24">
        <div className="max-w-7xl mx-auto px-6 text-white">
          <h2 className="text-3xl font-bold text-center mb-16">
            OUR PROFICIENCY
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              "100% Customer Satisfaction",
              "Agile & Proven Methodologies",
              "High-Performance Apps",
              "24/7 Technical Support",
              "Modern UI/UX Design",
              "Latest Mobile Technologies",
            ].map((title, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="h-10 w-10 rounded-full border-2 border-white flex items-center justify-center font-bold">
                  ✓
                </div>
                <p className="font-semibold">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= PLATFORMS ================= */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">
            Mobile Platforms We Build For
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {["Android", "iOS", "React Native", "Flutter"].map((p, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-md p-8"
              >
                <h3 className="font-bold text-cyan-600 mb-2">{p}</h3>
                <p className="text-slate-600 text-sm">
                  Scalable, secure, and high-performance applications tailored
                  to business needs.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= SHOWCASE IMAGES ================= */}
      <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen overflow-hidden">
        <div className="flex w-full">
          <motion.img
            src={mobileImg1}
            className="w-1/2 h-[420px] object-cover"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.img
            src={mobileImg2}
            className="w-1/2 h-[420px] object-cover"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>
      </div>

      {/* ================= OUR PROCESS (ENHANCED) ================= */}
      <div className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-20">
            OUR PROCESS
          </h2>

          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-cyan-300" />

            <div className="grid grid-cols-5 gap-6 relative z-10">
              {[
                {
                  step: "Planning",
                  desc:
                    "Understanding requirements, goals, target users, and defining app strategy.",
                },
                {
                  step: "Design",
                  desc:
                    "Creating wireframes and UI/UX designs focused on usability and engagement.",
                },
                {
                  step: "Development",
                  desc:
                    "Building scalable frontend and backend with secure APIs and integrations.",
                },
                {
                  step: "Testing",
                  desc:
                    "Rigorous QA to ensure performance, security, and bug-free experience.",
                },
                {
                  step: "Launch & Support",
                  desc:
                    "App store deployment, monitoring, updates, and continuous maintenance.",
                },
              ].map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <div className="h-16 w-16 bg-cyan-500 text-white rounded-full flex items-center justify-center font-bold mb-4 shadow-lg">
                    {i + 1}
                  </div>
                  <h4 className="font-semibold text-cyan-600 mb-2">
                    {p.step}
                  </h4>
                  <p className="text-xs text-slate-600 max-w-[160px]">
                    {p.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= CTA ================= */}
      <div className="bg-orange-500 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
          <div className="text-white text-center md:text-left">
            <h3 className="text-3xl font-bold mb-2">
              Let’s Build Your Mobile App
            </h3>
            <p className="text-orange-100">
              Turn your idea into a powerful mobile experience.
            </p>
          </div>
          <Link
            to="/contact"
            className="mt-6 md:mt-0 border-2 border-white text-white px-10 py-4 rounded-md font-semibold hover:bg-white hover:text-orange-600 transition"
          >
            REQUEST A QUOTE
          </Link>
        </div>
      </div>

    </section>
  );
}
