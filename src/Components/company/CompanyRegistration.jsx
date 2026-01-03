import React from "react";
import { motion } from "framer-motion";

export default function CompanyRegistration() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Company Registration
          </h1>
          <p className="text-slate-600 mb-8">
            Legal and registration details of EPA-Cybernest Solutions Pvt Ltd.
          </p>

          <div className="bg-cyan-50 p-10 rounded-2xl shadow">
            <p className="text-slate-600">
              Company registration documents, certificates, and legal information
              will be uploaded here soon.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
