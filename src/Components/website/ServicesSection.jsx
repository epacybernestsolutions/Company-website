import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Code,
  Cpu,
  Bot,
  Globe,
  Wrench,
  GraduationCap,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import AnimatedHoverCard from "./AnimatedHoverCard";

// 🔹 Background images for each card
import bg1 from "../../assets/services-bg-1.jpg";
import bg2 from "../../assets/services-bg-2.jpg";
import bg3 from "../../assets/services-bg-3.jpg";
import bg4 from "../../assets/services-bg-4.jpg";
import bg5 from "../../assets/services-bg-5.avif";
import bg6 from "../../assets/services-bg-6.webp";

const services = [
  {
    icon: Code,
    title: "Software Development",
    description:
      "Custom web, mobile, and enterprise software solutions built with cutting-edge technologies.",
    iconColor: "text-blue-400",
    animation: "code",
    bg: bg1,
  },
  {
    icon: Cpu,
    title: "Hardware Solutions",
    description:
      "Embedded systems, IoT devices, and custom hardware prototyping for modern applications.",
    iconColor: "text-purple-400",
    animation: "chip",
    bg: bg2,
  },
  {
    icon: Bot,
    title: "AI & Machine Learning",
    description:
      "Intelligent systems powered by generative AI, LLMs, and agentic AI architectures.",
    iconColor: "text-cyan-400",
    animation: "ai",
    bg: bg3,
  },
  {
    icon: Globe,
    title: "IoT & Automation",
    description:
      "Connected devices and smart automation solutions for industries and homes.",
    iconColor: "text-green-400",
    animation: "iot",
    bg: bg4,
  },
  {
    icon: Wrench,
    title: "Robotics Solutions",
    description:
      "Custom robotics design, prototyping, and industrial automation systems.",
    iconColor: "text-red-400",
    animation: "robotics",
    bg: bg5,
  },
  {
    icon: GraduationCap,
    title: "Training & Research",
    description:
      "Technical training programs, PhD thesis support, and academic research guidance.",
    iconColor: "text-orange-400",
    animation: "training",
    bg: bg6,
  },
];

export default function ServicesSection() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* 🌤 Light background accents */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-100 border border-cyan-200 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-cyan-600" />
            <span className="text-sm font-medium text-cyan-700">
              Our Expertise
            </span>
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Transformative Solutions
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive technology services designed to accelerate your digital
            journey and drive measurable business outcomes.
          </p>
        </motion.div>

        {/* 🔹 Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <AnimatedHoverCard
                animationType={service.animation}
                className="group relative h-full p-8 rounded-2xl bg-slate-900 text-white border border-slate-800 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                {/* 🖼 Hover animated background image */}
                <motion.img
                  src={service.bg}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 scale-110 group-hover:scale-100 transition-all duration-700"
                />

                {/* 🌑 Dark overlay */}
                <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* 🌑 Content */}
                <div className="relative z-10">
                  {/* Floating dark icon box */}
                  <div className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <service.icon
                      className={`w-7 h-7 ${service.iconColor}`}
                    />
                  </div>

                  <h3 className="text-xl font-semibold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 mb-6">
                    {service.description}
                  </p>

                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition group/link"
                  >
                    Learn more
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </AnimatedHoverCard>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
