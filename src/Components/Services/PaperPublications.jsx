import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function PaperPublications() {
  const processSteps = [
    {
      title: "Topic Selection",
      desc: "Identify novel, domain-relevant research topics aligned with journal or conference scope.",
    },
    {
      title: "Literature Review",
      desc: "Analyze existing research, identify gaps, and define the research problem clearly.",
    },
    {
      title: "Methodology Design",
      desc: "Develop system models, algorithms, architectures, and experimental setups.",
    },
    {
      title: "Paper Writing",
      desc: "Draft structured sections including abstract, introduction, methodology, and results.",
    },
    {
      title: "Plagiarism & Language Check",
      desc: "Reduce plagiarism, refine technical language, and improve academic clarity.",
    },
    {
      title: "Formatting & Submission",
      desc: "Format papers as per IEEE, Springer, Elsevier, or ACM standards and submit.",
    },
    {
      title: "Revision & Publication",
      desc: "Address reviewer comments, revise content, and support until final publication.",
    },
  ];

  return (
    <section className="pt-0 mt-0 bg-gradient-to-r from-cyan-500 via-blue-700 to-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-28">

        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Paper Publications & Paper Write-Ups
          </h1>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            End-to-end research paper writing, formatting, plagiarism reduction,
            and publication support in reputed journals and conferences.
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
            <h2 className="text-3xl font-bold mb-4">
              What are Paper Write-Ups & Publications?
            </h2>
            <p className="text-blue-100 leading-relaxed">
              Paper write-ups involve structured documentation of research work,
              while paper publications focus on submitting and publishing this
              work in reputed journals or conferences. These are essential for
              academic growth, PhD progress, and research credibility.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1456324504439-367cee3b3c32?q=80&w=1200&auto=format&fit=crop"
            alt="Research paper writing"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

        {/* ================= EPA INVOLVEMENT ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur rounded-3xl p-12 shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-6 text-cyan-300">
            How EPA-Cybernest is Involved?
          </h2>
          <p className="text-blue-100 leading-relaxed max-w-4xl">
            EPA-Cybernest Solutions Pvt. Ltd. provides complete assistance for
            paper write-ups and publications, guiding students, researchers,
            and professionals from topic selection to final acceptance. We
            ensure ethical, plagiarism-free, and journal-compliant research
            support across multiple domains.
          </p>
        </motion.div>

        {/* ================= WHY CHOOSE US ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-4">
            <h2 className="text-3xl font-bold mb-4">
              Why Choose EPA-Cybernest?
            </h2>
            {[
              "Experienced research mentors and technical experts",
              "Support for IEEE, Springer, Elsevier, ACM & Scopus journals",
              "Plagiarism-free and ethical research guidance",
              "Domain expertise in AI, ML, IoT, Web, Cloud & Data Science",
              "Complete support until paper acceptance",
              "Student-friendly and professional approach",
            ].map((point, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-green-400 text-xl">✔</span>
                <p className="text-blue-100">{point}</p>
              </div>
            ))}
          </div>

          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
            alt="Research collaboration"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>
{/* ================= SIDE BY SIDE IMAGES ================= */}
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen overflow-hidden"
>
  <div className="flex w-full">
    <motion.img
      src="https://images.unsplash.com/photo-1519337265831-281ec6cc8514?q=80&w=1600&auto=format&fit=crop"
      alt="Journal publication research"
      className="w-1/2 h-[420px] object-cover"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.img
      src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop"
      alt="Academic conference presentation"
      className="w-1/2 h-[420px] object-cover"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  </div>
</motion.div>


        {/* ================= PROCESS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-16">
            Paper Publication Process
          </h2>

          <div className="space-y-12">
            {processSteps.map((step, i) => (
              <div
                key={i}
                className={`flex flex-col md:flex-row ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-center gap-8`}
              >
                <div className="md:w-1/2 bg-white/10 backdrop-blur rounded-2xl p-8 shadow-lg">
                  <h3 className="text-xl font-bold mb-2 text-cyan-300">
                    Step {i + 1}: {step.title}
                  </h3>
                  <p className="text-blue-100">{step.desc}</p>
                </div>
                <div className="md:w-1/2 flex justify-center">
                  <div className="h-14 w-14 rounded-full bg-cyan-400 text-blue-950 flex items-center justify-center font-bold text-xl shadow-lg">
                    {i + 1}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= CTA ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-cyan-400 text-blue-950 rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between shadow-2xl"
        >
          <div>
            <h3 className="text-3xl font-bold mb-2">
              Ready to Publish Your Research?
            </h3>
            <p className="text-blue-900">
              Share your research idea and let us guide you to publication.
            </p>
          </div>
          <Link
            to="/contact"
            className="mt-6 md:mt-0 inline-flex items-center justify-center bg-blue-950 text-white px-10 py-4 rounded-md font-semibold hover:bg-blue-900 transition"
          >
            SHARE YOUR IDEA
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
