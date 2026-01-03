import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Layers,
  Wrench,
  Smartphone,
  Star,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";

import laptopView from "../../assets/laptop-view.jpeg";
import tabletView from "../../assets/tab-view.png";
import mobileView from "../../assets/mobile-view.png";

const floatAnim = {
  animate: {
    y: [0, -10, 0],
  },
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

const leftFeatures = [
  {
    icon: Code,
    title: "Cross-Device Compatibility",
    desc: "Optimized performance across laptops, tablets, and mobiles.",
  },
  {
    icon: Layers,
    title: "Highly Flexible Layout",
    desc: "Layouts adapt seamlessly to any screen resolution.",
  },
  {
    icon: Wrench,
    title: "Reduced Maintenance Efforts",
    desc: "One design system reduces maintenance and upgrades.",
  },
];

const rightFeatures = [
  {
    icon: Smartphone,
    title: "Retina Ready",
    desc: "Crystal-clear visuals on high-resolution displays.",
  },
  {
    icon: Star,
    title: "Outstanding UX",
    desc: "Consistent, intuitive experience on every device.",
  },
  {
    icon: Search,
    title: "Google Recommended",
    desc: "Responsive sites rank better in search results.",
  },
];

export default function ResponsiveDesignSection() {
  return (
    <section className="relative py-15 bg-black text-white overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/80" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-wide">
            RESPONSIVE DESIGN
          </h2>
          <p className="mt-2 text-lg text-slate-300">
            ON LAPTOP, TABLET & MOBILE DEVICES
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Left Features */}
          <div className="space-y-12">
            {leftFeatures.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 items-start"
              >
                <item.icon className="w-7 h-7 text-cyan-400 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">
                    {item.title}
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center Devices */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center relative"
          >
            {/* Glow Ring */}
            <div className="absolute -top-10 w-[520px] h-[320px] bg-cyan-500/20 blur-3xl rounded-full" />

            {/* Laptop */}
            <motion.img
              src={laptopView}
              alt="Laptop View"
              className="relative w-[560px] max-w-full drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)] cursor-pointer"
              whileHover={{ scale: 1.05 }}
              {...floatAnim}
            />

            {/* Tablet & Mobile under laptop */}
          {/* Tablet & Mobile under laptop */}
<div className="mt-12 flex justify-center gap-28 w-full max-w-[560px]">
  <motion.img
    src={tabletView}
    alt="Tablet View"
    className="w-[210px] drop-shadow-2xl cursor-pointer"
    whileHover={{ scale: 1.08 }}
    animate={{ y: [0, -8, 0] }}
    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
  />

  <motion.img
    src={mobileView}
    alt="Mobile View"
    className="w-[170px] drop-shadow-2xl cursor-pointer"
    whileHover={{ scale: 1.1 }}
    animate={{ y: [0, -6, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
  />
</div>

          </motion.div>

          {/* Right Features */}
          <div className="space-y-12">
            {rightFeatures.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 items-start"
              >
                <item.icon className="w-7 h-7 text-cyan-400 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">
                    {item.title}
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
        <Link to="/Contact">
            <button
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 
                        text-white font-semibold rounded-full shadow-lg 
                        hover:shadow-cyan-500/40 transition-all duration-300"
            >
            Build My Responsive Website
            </button>
        </Link>
        </div>

      </div>
    </section>
  );
}
