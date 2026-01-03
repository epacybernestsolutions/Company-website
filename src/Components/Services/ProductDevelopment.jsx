import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import devImg1 from "../../assets/product-dev-1.webp";
import devImg2 from "../../assets/product-dev-2.jpg";
import logo from "../../assets/logo.png"; 

const products = [
  {
    title: "Automatic Wheelchair with Health Monitoring",
    domain: "Healthcare",
    desc: "User-controlled smart wheelchair with integrated real-time health monitoring for safety and mobility assistance.",
    img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "EV Vehicle",
    domain: "Automobiles",
    desc: "Battery-powered electric vehicle enabling sustainable and efficient transportation solutions.",
    img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Smart Sprinklers",
    domain: "Agriculture",
    desc: "IoT-enabled irrigation system optimizing water usage based on soil and climate conditions.",
    img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "E-Learning Platform",
    domain: "Training & Education",
    desc: "Interactive digital learning ecosystem with analytics and content management.",
    img: "https://images.unsplash.com/photo-1584697964358-3e14ca57658b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "E-Commerce Solutions",
    domain: "Logistics",
    desc: "Scalable e-commerce platforms with payments, inventory, and delivery tracking.",
    img: "https://images.unsplash.com/photo-1515168833906-d2a3b82b302a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "AI Intelligent Agents",
    domain: "Artificial Intelligence",
    desc: "Autonomous AI agents for automation, analytics, and customer engagement.",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function ProductDevelopment() {
  return (
    <section className="relative pt-0 mt-0 overflow-hidden bg-gradient-to-b from-orange-50 via-white to-orange-100">
      {/* Background Watermark Logo */}
<div
  className="absolute inset-0 bg-no-repeat bg-center opacity-5 pointer-events-none"
  style={{
    backgroundImage: `url(${logo})`,
    backgroundSize: "60%",
  }}
/>

      <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Product Development
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            At <span className="font-semibold text-sky-600">EPA Cybernest Solutions Pvt. Ltd.</span>, 
            we transform innovative ideas into scalable, market-ready products across industries.
          </p>
        </motion.div>

        {/* What is Product Development */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              What is Product Development?
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Product development is the complete journey of converting an idea into a functional,
              reliable, and scalable solution. It involves ideation, design, prototyping, engineering,
              validation, and deployment aligned with business goals and user needs.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop"
            alt="Product development"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

        {/* EPA Success */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-sky-600 text-white rounded-3xl p-12 shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-6">
            How EPA Cybernest Excels in Product Development
          </h2>
          <p className="leading-relaxed text-sky-100 max-w-4xl">
            EPA Cybernest has successfully delivered innovative products across healthcare,
            automobiles, agriculture, education, logistics, and AI by combining strong system
            architecture, intuitive UX, and robust engineering practices.
          </p>
        </motion.div>

        {/* Full Width Product Development Visuals */}
        {/* Full Width Side-by-Side Product Development Visuals */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen overflow-hidden"
        >
          <div className="flex w-full">
            <motion.img
              src={devImg1}
              alt="Product innovation workspace"
              className="w-1/2 h-[420px] object-cover"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />

            <motion.img
              src={devImg2}
              alt="Creative product design"
              className="w-1/2 h-[420px] object-cover"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
        {/* CTA Full Width Bar – exactly like reference */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-emerald-500"
        >
          <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between">
            <div className="text-white text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-bold mb-3">
                Let’s Get Started Your Project
              </h3>
              <p className="text-emerald-100 text-lg">
                We will help you to achieve your goals and grow your business.
              </p>
            </div>

            <Link
              to="/contact"
              className="mt-6 md:mt-0 inline-flex items-center justify-center border-2 border-white text-white font-semibold px-10 py-4 rounded-md hover:bg-white hover:text-emerald-600 transition"
            >
              REQUEST A QUOTE
            </Link>
          </div>
        </motion.div>


        {/* Products Intro */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Products in Multiple Sectors
          </h2>
          <p className="text-slate-600 max-w-3xl mx-auto">
            Our portfolio reflects our capability to innovate across diverse domains.
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-3">
                <span className="text-sm font-semibold text-sky-600 bg-sky-50 px-3 py-1 rounded-full">
                  {p.domain}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {p.title}
                </h3>
                <p className="text-slate-600 text-sm">
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ownership */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center bg-slate-900 text-white rounded-3xl p-12 shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-4">
            Owned by EPA Cybernest Solutions Pvt. Ltd.
          </h2>
          <p className="text-slate-300 max-w-4xl mx-auto">
            All showcased products are proudly conceptualized, designed, and developed by EPA
            Cybernest, demonstrating our commitment to innovation and excellence.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
