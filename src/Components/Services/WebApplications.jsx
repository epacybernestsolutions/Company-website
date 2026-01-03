import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import logo from "../../assets/logo.png";
import webImg1 from "../../assets/web-app-1.jpg";
import webImg2 from "../../assets/web-app-2.avif";

export default function WebApplications() {
  return (
    <section className="relative pt-0 mt-0 overflow-hidden bg-gradient-to-b from-orange-50 via-white to-orange-100">

      {/* Watermark Logo */}
      <div
        className="absolute inset-0 bg-no-repeat bg-center opacity-15 pointer-events-none"
        style={{
          backgroundImage: `url(${logo})`,
          backgroundSize: "60%",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 space-y-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Web Application Development
          </h1>
          <p className="text-lg text-slate-600 max-w-4xl mx-auto">
            <span className="font-semibold text-orange-500">
              EPA Cybernest Solutions Pvt. Ltd.
            </span>{" "}
            delivers secure, scalable, and reliable web solutions across logistics,
            AI integrations, healthcare, fintech, and enterprise platforms.
          </p>
        </motion.div>

        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Powerful Web Applications for Modern Businesses
            </h2>
            <p className="text-slate-600 leading-relaxed">
              We engineer web platforms that deliver performance, security, and
              seamless user experience. From enterprise dashboards to AI-powered
              portals and payment systems, our solutions are built to scale.
            </p>
          </div>
          <img
            src={webImg1}
            alt="Web development"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

        {/* ================= OUR PROFICIENCY ================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-cyan-500 py-20"
        >
          <div className="max-w-7xl mx-auto px-6 text-white">
            <h2 className="text-3xl font-bold text-center mb-14">
              OUR PROFICIENCY
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                {
                  title: "100% Customer Satisfaction",
                  desc: "We focus on delivering high-quality, business-ready solutions ensuring complete client satisfaction.",
                },
                {
                  title: "Proven Methods & Practices",
                  desc: "We apply industry best practices and agile methodologies for reliable results.",
                },
                {
                  title: "Rapid Data Processing",
                  desc: "Our systems are optimized for speed, scalability, and cross-platform compatibility.",
                },
                {
                  title: "Round-the-Clock Support",
                  desc: "24/7 technical assistance through multiple channels for continuous reliability.",
                },
                {
                  title: "Fully Responsive Design",
                  desc: "Modern, mobile-first, standards-compliant UI ensuring optimal performance.",
                },
                {
                  title: "Cutting-Edge Technology",
                  desc: "We adopt the latest technologies to keep your business ahead of the curve.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="h-10 w-10 rounded-full border-2 border-white flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                    <p className="text-cyan-100 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ================= TECHNOLOGIES / SERVICES ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Technologies We Work With
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                title: "Android App Development",
                desc: "Build high-performance Android apps using Java/Kotlin with seamless UI and Google Play deployment.",
              },
              {
                title: "iOS App Development",
                desc: "Scalable and secure iOS applications using Swift and Apple ecosystem tools.",
              },
              {
                title: "Apache Cordova",
                desc: "Hybrid apps using HTML, CSS, and JavaScript with cross-platform compatibility.",
              },
              {
                title: "Ionic App Development",
                desc: "Hybrid framework for building fast, responsive apps using Angular and web technologies.",
              },
              {
                title: "React Native",
                desc: "Cross-platform apps using single JavaScript codebase with near-native performance.",
              },
              {
                title: "Flutter App Development",
                desc: "Google’s UI toolkit for building natively compiled apps with rich UI and high speed.",
              },
            ].map((tech, i) => (
              <div
                key={i}
                className="bg-cyan-50 rounded-3xl p-8 shadow-md text-center"
              >
                <h4 className="text-lg font-bold text-cyan-600 mb-3">
                  {tech.title}
                </h4>
                <p className="text-slate-600 text-sm mb-6">
                  {tech.desc}
                </p>
                <button className="bg-cyan-500 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-cyan-600 transition">
                  READ MORE
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= SIDE BY SIDE IMAGES ================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen overflow-hidden"
        >
          <div className="flex w-full">
            <motion.img
              src={webImg1}
              alt="Showcase 1"
              className="w-1/2 h-[420px] object-cover"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.img
              src={webImg2}
              alt="Showcase 2"
              className="w-1/2 h-[420px] object-cover"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

        {/* ================= OUR PROCESS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-14">
            OUR PROCESS
          </h2>

          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-cyan-400" />
            <div className="grid grid-cols-5 gap-4 relative z-10">
              {[
                { step: "PLANNING", desc: "Understanding goals and requirements." },
                { step: "DEVELOPMENT", desc: "Building scalable solutions." },
                { step: "REVIEW & TEST", desc: "Ensuring quality and reliability." },
                { step: "LAUNCH", desc: "Deploying to production." },
                { step: "MAINTENANCE", desc: "Continuous support & upgrades." },
              ].map((p, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="h-14 w-14 bg-cyan-500 text-white rounded-full flex items-center justify-center font-bold mb-3">
                    {i + 1}
                  </div>
                  <h4 className="font-semibold text-cyan-600">{p.step}</h4>
                  <p className="text-xs text-slate-600 mt-2 max-w-[140px]">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ================= CTA ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-orange-500"
        >
          <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between">
            <div className="text-white text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-bold mb-2">
                Let’s Build Your Web Solution
              </h3>
              <p className="text-orange-100 text-lg">
                We help you achieve your goals and grow your business.
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-6 md:mt-0 inline-flex items-center justify-center border-2 border-white text-white font-semibold px-10 py-4 rounded-md hover:bg-white hover:text-orange-600 transition"
            >
              REQUEST A QUOTE
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
