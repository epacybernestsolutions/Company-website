import React from "react";
import { motion } from "framer-motion";

export default function PaperPublications() {
  const processSteps = [
    {
      title: "Topic Identification",
      desc: "Selecting novel and research-oriented topics aligned with university and journal scope.",
    },
    {
      title: "Literature Review",
      desc: "Performing in-depth analysis of existing research to identify gaps and limitations.",
    },
    {
      title: "Problem Formulation",
      desc: "Defining clear problem statements, objectives, and research contributions.",
    },
    {
      title: "Methodology & Implementation",
      desc: "Designing algorithms, models, system architecture, and experimental setup.",
    },
    {
      title: "Paper Writing",
      desc: "Drafting structured sections including abstract, introduction, methodology, and results.",
    },
    {
      title: "Plagiarism & Formatting",
      desc: "Reducing plagiarism and formatting papers as per IEEE, Springer, Elsevier, or ACM standards.",
    },
    {
      title: "Submission & Publication",
      desc: "Journal/conference submission, reviewer response handling, and publication support.",
    },
  ];

  return (
    <section className="pt-0 mt-0 bg-gradient-to-b from-yellow-50 via-orange-50 to-orange-100">
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-24">

        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Paper Publications & PhD Research Support
          </h1>
          <p className="text-lg text-slate-700 max-w-3xl mx-auto">
            End-to-end support for research paper write-ups, journal publications,
            and PhD assistance with ethical and academic integrity.
          </p>
        </motion.div>

        {/* ================= WHAT IS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              What are Paper Publications & Write-Ups?
            </h2>
            <p className="text-slate-700 leading-relaxed">
              Paper write-ups involve structured documentation of research work,
              while paper publications focus on submitting and publishing this
              work in reputed journals and conferences. These are essential for
              PhD scholars, postgraduate students, and researchers to validate
              their contributions and gain academic recognition.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              How EPA-Cybernest Supports PhD Scholars
            </h2>
            <p className="text-slate-700 leading-relaxed">
              EPA-Cybernest Solutions Pvt. Ltd. provides structured PhD assistance
              including topic selection, research gap analysis, implementation
              guidance, paper writing, plagiarism reduction, and publication
              support. Our approach is ethical, mentor-driven, and aligned with
              university and journal standards.
            </p>
          </div>
        </motion.div>

        {/* ================= VERTICAL PROCESS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-20">
            Our Research & Publication Process
          </h2>

          <div className="relative max-w-5xl mx-auto">

            {/* Thick Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-2 bg-orange-400 rounded-full" />

            <div className="space-y-16">
              {processSteps.map((step, i) => (
                <div
                  key={i}
                  className={`relative flex flex-col md:flex-row items-center ${
                    i % 2 === 0 ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Content Card */}
                  <div
                    className={`md:w-5/12 bg-white rounded-2xl shadow-lg p-8 ${
                      i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    <h3 className="text-xl font-bold text-orange-600 mb-2">
                      Step {i + 1}: {step.title}
                    </h3>
                    <p className="text-slate-700">
                      {step.desc}
                    </p>
                  </div>

                  {/* Step Indicator */}
                  <div className="absolute left-1/2 transform -translate-x-1/2">
                    <div className="h-12 w-12 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold shadow-lg">
                      {i + 1}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
