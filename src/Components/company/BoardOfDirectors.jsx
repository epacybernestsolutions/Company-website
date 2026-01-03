import React from "react";
import { motion } from "framer-motion";

export default function BoardOfDirectors() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Board of Directors
          </h1>
          <p className="text-slate-600 mb-8">
            Our leadership team brings together vision, experience, and
            commitment to excellence.
          </p>

          <div className="bg-white p-10 rounded-2xl shadow border">
            <p className="text-slate-500">
              Board member details will be updated here soon.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
