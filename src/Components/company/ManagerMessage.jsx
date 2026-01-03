import React from "react";
import { motion } from "framer-motion";

export default function ManagerMessage() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-cyan-50 p-10 rounded-2xl shadow"
        >
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            Manager’s Message
          </h1>
          <p className="text-slate-600 leading-relaxed mb-4">
            At EPA-Cybernest, our focus has always been on innovation with
            integrity. We believe in building solutions that not only solve
            problems but also inspire progress.
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Our journey since 2025 has been fueled by a passionate team and the
            trust of our clients. Together, we strive to create meaningful
            impact in technology and research.
          </p>
          <p className="font-semibold text-slate-900 mt-6">
            — Prashanth Reddy Bheemreddy  
            <br />
            Founder & Managing Director
          </p>
        </motion.div>
      </div>
    </section>
  );
}
