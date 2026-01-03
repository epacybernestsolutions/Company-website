import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function WebDesignDeployment() {
  const process = [
    {
      title: "Requirement Analysis",
      desc: "Understand client goals, target audience, and business requirements to define project scope.",
    },
    {
      title: "UI/UX Design",
      desc: "Create wireframes and modern user-centric designs aligned with brand identity.",
    },
    {
      title: "Development",
      desc: "Build responsive frontend and robust backend using modern frameworks and best practices.",
    },
    {
      title: "Content & Integration",
      desc: "Integrate APIs, databases, CMS, and business tools for seamless functionality.",
    },
    {
      title: "Testing & QA",
      desc: "Perform functional, performance, and cross-browser testing to ensure quality.",
    },
    {
      title: "Deployment & Go Live",
      desc: "Deploy securely on cloud/hosting platforms with domain and SSL setup.",
    },
    {
      title: "Maintenance & Support",
      desc: "Provide continuous monitoring, updates, backups, and performance optimization.",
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
            Web Design & Deployment
          </h1>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            Build stunning, high-performance websites and deploy them securely
            with scalable infrastructure for long-term success.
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
              What is Web Design & Deployment?
            </h2>
            <p className="text-blue-100 leading-relaxed">
              Web design focuses on creating visually appealing, user-friendly,
              and responsive interfaces, while deployment ensures your website
              is securely hosted, optimized, and made accessible to users across
              the globe. Together, they deliver a complete digital presence for
              your business.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop"
            alt="Web design workspace"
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
            EPA-Cybernest Solutions Pvt. Ltd. delivers end-to-end web solutions —
            from strategy, UI/UX design, and full-stack development to secure
            cloud deployment and continuous maintenance. We ensure your website
            is fast, scalable, SEO-friendly, and aligned with business goals.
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
              "End-to-end ownership from design to deployment",
              "Modern UI/UX with responsive layouts",
              "High-performance and scalable architecture",
              "Secure hosting with SSL & cloud setup",
              "SEO-optimized and fast-loading websites",
              "Dedicated support and maintenance",
            ].map((point, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-green-400 text-xl">✔</span>
                <p className="text-blue-100">{point}</p>
              </div>
            ))}
          </div>

          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop"
            alt="Team collaboration"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

        {/* ================= SIDE BY SIDE WEB IMAGES ================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen overflow-hidden"
        >
          <div className="flex w-full">
            <motion.img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop"
              alt="Web design mockups"
              className="w-1/2 h-[420px] object-cover"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.img
              src="https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=1600&auto=format&fit=crop"
              alt="Website development"
              className="w-1/2 h-[420px] object-cover"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* ================= PROCESS (ALTERNATING) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-16">
            Web Design & Deployment Process
          </h2>

          <div className="space-y-12">
            {process.map((step, i) => (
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
                  <div className="h-14 w-14 rounded-full bg-cyan-400 text-blue-900 flex items-center justify-center font-bold text-xl shadow-lg">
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
              Have an Idea to Share?
            </h3>
            <p className="text-blue-900">
              Let’s transform your idea into a powerful web solution.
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
