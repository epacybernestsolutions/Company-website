import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function BeautifulCTASection() {
  return (
    <section className="relative w-full overflow-hidden bg-orange-500 py-3">
      {/* Subtle pattern / shapes */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-16 h-16 border border-white/40 rotate-12" />
        <div className="absolute top-1/2 left-1/4 w-10 h-10 border border-white/30 rotate-45" />
        <div className="absolute bottom-16 right-24 w-14 h-14 border border-white/30 rotate-12" />
        <div className="absolute bottom-10 left-1/3 w-6 h-6 bg-white/30 rounded-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
        >
          WE CREATE BEAUTIFUL THINGS
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-white/90 max-w-2xl mx-auto mb-8"
        >
          We are building bridges in web technology in order to connect the
          client’s goal to reality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            to="/Portfolio"
            className="inline-block px-8 py-4 border-2 border-white text-white font-semibold rounded-md hover:bg-white hover:text-cyan-600 transition-all duration-300"
          >
            VIEW FULL PORTFOLIO
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
