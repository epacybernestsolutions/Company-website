import React from "react";

export default function HireUs() {
  return (
    <section className="min-h-screen bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-100 mb-4">
            Hire Us
          </h1>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            Partner with EPA Cybernest to build scalable software, AI-driven
            solutions, and enterprise-grade digital platforms.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Custom Software Development",
              desc: "Tailored web and enterprise applications designed for scalability.",
            },
            {
              title: "AI & Machine Learning Solutions",
              desc: "Predictive analytics, automation, and intelligent systems.",
            },
            {
              title: "Web & Mobile Applications",
              desc: "Modern, responsive, and high-performance applications.",
            },
            {
              title: "Cloud & DevOps Services",
              desc: "Secure cloud deployment, CI/CD, and infrastructure optimization.",
            },
            {
              title: "Research & PhD Assistance",
              desc: "End-to-end support for research, publications, and implementations.",
            },
            {
              title: "Technical Training",
              desc: "Industry-focused training programs for students and professionals.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-cyan-500 transition"
            >
              <h3 className="text-xl font-semibold text-cyan-400 mb-3">
                {item.title}
              </h3>
              <p className="text-slate-400 text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Process */}
        <div className="mt-20 bg-slate-900 border border-slate-800 rounded-xl p-10">
          <h2 className="text-2xl font-bold text-slate-100 mb-6">
            How We Work
          </h2>
          <ul className="space-y-4 text-slate-400">
            <li>✔ Requirement analysis & consultation</li>
            <li>✔ Solution architecture & planning</li>
            <li>✔ Agile development & testing</li>
            <li>✔ Deployment & post-launch support</li>
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <p className="text-slate-300 mb-6">
            Ready to start your project with us?
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full shadow hover:scale-105 transition"
          >
            Hire EPA Cybernest
          </a>
        </div>
      </div>
    </section>
  );
}
