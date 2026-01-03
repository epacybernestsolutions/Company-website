import React from "react";
import { motion } from "framer-motion";

export default function IndustryLayout({ title, subtitle, points = [] }) {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-900 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* ===== Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {title}
          </h1>

          <p className="text-lg text-slate-300 max-w-3xl">
            {subtitle}
          </p>
        </motion.div>

        {/* ===== Cards ===== */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {points.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="h-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all overflow-hidden">

                {/* ===== Image ===== */}
                <div className="relative h-48 rounded-xl overflow-hidden mb-6">
                  <img
                    src={item.image || "/images/industries/placeholder.jpg"}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                {/* ===== Title ===== */}
                <h3 className="text-xl font-semibold text-cyan-400 mb-2 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>

                {/* ===== Description ===== */}
                <p className="text-slate-300 text-sm mb-4">
                  {item.desc}
                </p>

                {/* ===== Tools / Tags ===== */}
                {item.tools && (
                  <div className="flex flex-wrap gap-2">
                    {item.tools.map((tool, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs rounded-full bg-white/10 text-slate-200 border border-white/20"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
