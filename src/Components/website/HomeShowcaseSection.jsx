import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// 👉 Use your own images here (put them in src/assets)
import webMarketingImg from "../../assets/web-marketing.webp";
import webDesignImg from "../../assets/web-design.webp";

export default function HomeShowcaseSection() {
  return (
    <section className="w-full bg-white">
      {/* ===== Image Showcase ===== */}
      <div className="grid md:grid-cols-2 w-full">
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h-[300px] sm:h-[400px] md:h-[450px]"
        >
          <img
            src={webMarketingImg}
            alt="Web Marketing"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h-[300px] sm:h-[400px] md:h-[450px]"
        >
          <img
            src={webDesignImg}
            alt="Web Design"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      {/* ===== Green CTA Bar ===== */}
      <div className="bg-emerald-500 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-white text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-semibold">
              Let’s Get Started Your Project
            </h3>
            <p className="text-emerald-100 mt-1">
              We will help you to achieve your goals and grow your business.
            </p>
          </div>

          <Link
            to="/Contact"
            className="px-8 py-3 border-2 border-white text-white rounded-md font-medium hover:bg-white hover:text-emerald-600 transition"
          >
            REQUEST A QUOTE
          </Link>
        </div>
      </div>
    </section>
  );
}
