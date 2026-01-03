import React from "react";

export default function Clients() {
  return (
    <section className="min-h-screen bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-100 mb-4">
            Our Clients
          </h1>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            We collaborate with startups, enterprises, educational institutions,
            and research organizations to deliver impactful digital solutions.
          </p>
        </div>

        {/* Client Categories */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Startups",
              desc: "Helping startups build MVPs, scalable platforms, and AI-driven products.",
            },
            {
              title: "Enterprises",
              desc: "Delivering secure, high-performance enterprise-grade solutions.",
            },
            {
              title: "Educational Institutions",
              desc: "Supporting universities and colleges with training, projects, and research.",
            },
            {
              title: "Research Organizations",
              desc: "Providing AI, data science, and PhD research assistance.",
            },
            {
              title: "Healthcare & Industry",
              desc: "Developing industry-specific software and automation solutions.",
            },
            {
              title: "Global Clients",
              desc: "Serving clients across multiple geographies with cloud-enabled solutions.",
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

        {/* CTA */}
        <div className="text-center mt-20">
          <p className="text-slate-300 mb-6">
            Want to become our next success story?
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full shadow hover:scale-105 transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
