import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import aiImg1 from "../../assets/ai-1.webp";
import aiImg2 from "../../assets/ai-2.png";
import logo from "../../assets/logo.png";

export default function AIBasedProjects() {
  const tools = [
    { name: "Python", icon: "🐍" },
    { name: "TensorFlow", icon: "🧠" },
    { name: "PyTorch", icon: "🔥" },
    { name: "OpenAI", icon: "🤖" },
    { name: "HuggingFace", icon: "🤗" },
    { name: "LangChain", icon: "🔗" },
    { name: "Docker", icon: "🐳" },
    { name: "Kubernetes", icon: "☸️" },
    { name: "AWS", icon: "☁️" },
    { name: "Azure", icon: "🔷" },
    { name: "MongoDB", icon: "🍃" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "UiPath", icon: "🧩" },
    { name: "Power Automate", icon: "⚡" },
    { name: "Zapier", icon: "🔁" },
  ];

  return (
    <section className="pt-0 mt-0 bg-gradient-to-b from-blue-950 via-sky-900 to-sky-100 text-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-28">

        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            AI Automation Solutions
          </h1>
          <p className="text-lg text-sky-200 max-w-3xl mx-auto">
            <span className="font-semibold text-sky-400">
              EPA-Cybernest Solutions Pvt. Ltd.
            </span>{" "}
            delivers intelligent AI automation systems that streamline operations,
            enhance decisions, and accelerate digital transformation.
          </p>
        </motion.div>

        {/* ================= WHAT & WHY (IMAGE BLOCKS) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12"
        >
          {/* What */}
          <motion.div
            whileHover={{ y: -8 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={aiImg1}
              alt="What is AI Automation"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-blue-950/75" />
            <div className="relative z-10 p-10 text-white">
              <h2 className="text-2xl font-bold mb-4">
                What is AI Automation?
              </h2>
              <p className="leading-relaxed text-sky-200">
                AI Automation integrates artificial intelligence with automated
                workflows to enable systems to learn from data, make decisions,
                understand language, and execute tasks autonomously. It adapts
                continuously to deliver smarter, self-improving processes.
              </p>
            </div>
          </motion.div>

          {/* Why */}
          <motion.div
            whileHover={{ y: -8 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={aiImg2}
              alt="Why AI Automation"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-blue-900/75" />
            <div className="relative z-10 p-10 text-white">
              <h2 className="text-2xl font-bold mb-4">
                Why AI Automation?
              </h2>
              <ul className="space-y-2 text-sky-200 list-disc list-inside">
                <li>Boost productivity and efficiency</li>
                <li>Reduce operational cost and errors</li>
                <li>Enable data-driven decisions</li>
                <li>Scale processes effortlessly</li>
                <li>Deliver 24/7 intelligent experiences</li>
                <li>Stay competitive with innovation</li>
              </ul>
            </div>
          </motion.div>
        </motion.div>

        {/* ================= EPA INVOLVEMENT ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-sky-900 text-white rounded-3xl p-12 shadow-xl border border-sky-800"
        >
          <h2 className="text-3xl font-bold mb-6 text-sky-400">
            How EPA-Cybernest is Involved in AI Automation
          </h2>
          <p className="text-sky-200 leading-relaxed max-w-4xl">
            EPA-Cybernest Solutions Pvt. Ltd. designs and delivers end-to-end AI
            automation by combining intelligent process automation, machine
            learning, NLP, and autonomous agents. We help organizations automate
            workflows across customer support, finance, logistics, healthcare,
            and enterprise systems with secure, scalable deployments.
          </p>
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
              src={aiImg1}
              alt="AI dashboard"
              className="w-1/2 h-[420px] object-cover"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.img
              src={aiImg2}
              alt="AI workflow"
              className="w-1/2 h-[420px] object-cover"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

        {/* ================= TOOLS MARQUEE ================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="overflow-hidden bg-sky-900 py-14 rounded-3xl shadow-lg border border-sky-800"
        >
          <h3 className="text-2xl font-bold text-center text-sky-400 mb-10">
            Tools & Technologies We Use
          </h3>

          <div className="relative w-full overflow-hidden">
            <motion.div
              className="flex gap-16 whitespace-nowrap items-center"
              animate={{ x: ["0%", "-100%"] }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
            >
              {[...tools, ...tools].map((tool, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center min-w-[90px]"
                >
                  <div className="h-16 w-16 bg-sky-800 rounded-full flex items-center justify-center text-3xl shadow border border-sky-700">
                    {tool.icon}
                  </div>
                  <span className="mt-2 text-sm font-semibold text-sky-200">
                    {tool.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* ================= OUR PROCESS WITH WATERMARK ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative py-28 bg-sky-900 overflow-hidden rounded-3xl border border-sky-800"
        >
          {/* Watermark */}
          <div
            className="absolute inset-0 bg-center bg-no-repeat opacity-10 pointer-events-none"
            style={{
              backgroundImage: `url(${logo})`,
              backgroundSize: "50%",
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-4 mb-20">
              <h2 className="text-3xl md:text-4xl font-extrabold text-sky-400 border-b-4 border-sky-400 pb-2">
                OUR PROCESS
              </h2>
              <span className="text-4xl text-sky-400">→</span>
            </div>

            <div className="relative">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-sky-700" />

              <div className="grid grid-cols-5 gap-6 relative z-10">
                {[
                  {
                    step: "Discovery",
                    desc:
                      "Analyze workflows and identify AI automation opportunities.",
                  },
                  {
                    step: "Design",
                    desc:
                      "Architect data pipelines, models, and system integrations.",
                  },
                  {
                    step: "Build",
                    desc:
                      "Develop ML models, AI agents, and automation workflows.",
                  },
                  {
                    step: "Deploy",
                    desc:
                      "Deploy securely on scalable cloud infrastructure.",
                  },
                  {
                    step: "Optimize",
                    desc:
                      "Monitor, retrain, and continuously improve performance.",
                  },
                ].map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col items-center"
                  >
                    <div className="h-16 w-16 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold mb-4 shadow-lg">
                      {i + 1}
                    </div>
                    <h4 className="font-semibold text-sky-400 mb-2">
                      {p.step}
                    </h4>
                    <p className="text-xs text-sky-200 max-w-[160px]">
                      {p.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================= CTA ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-sky-500 rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between text-white shadow-xl"
        >
          <div>
            <h3 className="text-3xl font-bold mb-2">
              Ready to Automate with AI?
            </h3>
            <p className="text-sky-100">
              Let EPA-Cybernest transform your business with intelligent automation.
            </p>
          </div>
          <Link
            to="/contact"
            className="mt-6 md:mt-0 inline-flex items-center justify-center border-2 border-white px-10 py-4 rounded-md font-semibold hover:bg-white hover:text-sky-600 transition"
          >
            CONTACT EPA
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
