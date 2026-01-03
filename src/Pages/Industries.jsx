import React from "react";
import { motion } from "framer-motion";
import {
  HeartPulse,
  ShoppingCart,
  Building2,
  Factory,
  GraduationCap,
  Truck,
  Plane,
  Bot,
  Sparkles,
} from "lucide-react";

import CTASection from "../Components/website/CTASection";

const industryCategories = [
  {
    title: "Healthcare",
    description:
      "Digital healthcare solutions for hospitals, clinics, and medical platforms.",
    icon: HeartPulse,
    color: "from-red-500 to-pink-600",
    domains: [
      "Hospital Management Systems",
      "Electronic Medical Records (EMR)",
      "AI Diagnostics",
      "Telemedicine",
      "Healthcare Analytics",
    ],
  },
  {
    title: "Retail & E-Commerce",
    description:
      "Omnichannel retail solutions and intelligent customer experiences.",
    icon: ShoppingCart,
    color: "from-orange-500 to-amber-600",
    domains: [
      "E-Commerce Platforms",
      "POS Systems",
      "Customer Analytics",
      "Inventory Management",
      "Recommendation Engines",
    ],
  },
  {
    title: "Real Estate",
    description:
      "Technology solutions for property management and smart real estate.",
    icon: Building2,
    color: "from-indigo-500 to-indigo-600",
    domains: [
      "Property Management Systems",
      "CRM Solutions",
      "Virtual Property Tours",
      "Smart Buildings",
      "Data Analytics",
    ],
  },
  {
    title: "Manufacturing",
    description:
      "Automation and Industry 4.0 solutions for smart manufacturing.",
    icon: Factory,
    color: "from-green-500 to-emerald-600",
    domains: [
      "Industrial Automation",
      "IoT Integration",
      "Predictive Maintenance",
      "Robotics",
      "Quality Monitoring",
    ],
  },
  {
    title: "Education & E-Learning",
    description:
      "Digital learning platforms and smart education solutions.",
    icon: GraduationCap,
    color: "from-blue-500 to-sky-600",
    domains: [
      "Learning Management Systems (LMS)",
      "Virtual Classrooms",
      "E-Learning Platforms",
      "Student Analytics",
      "Online Assessments",
    ],
  },
  {
    title: "Logistics & Supply Chain",
    description:
      "Smart logistics, tracking, and supply chain optimization systems.",
    icon: Truck,
    color: "from-cyan-500 to-teal-600",
    domains: [
      "Fleet Management",
      "Supply Chain Analytics",
      "Real-Time Tracking",
      "Warehouse Automation",
      "Route Optimization",
    ],
  },
  {
    title: "Travel & Hospitality",
    description:
      "Technology solutions for travel, tourism, and hospitality businesses.",
    icon: Plane,
    color: "from-purple-500 to-fuchsia-600",
    domains: [
      "Booking Platforms",
      "CRM Systems",
      "Customer Experience Platforms",
      "Travel Analytics",
      "Mobile Applications",
    ],
  },
  {
    title: "Robotics & Automation",
    description:
      "Advanced robotics systems and intelligent automation solutions.",
    icon: Bot,
    color: "from-slate-500 to-slate-700",
    domains: [
      "Industrial Robotics",
      "Autonomous Systems",
      "Computer Vision",
      "Motion Control",
      "AI-Driven Automation",
    ],
  },
];

export default function Industries() {
  return (
    <main className="pt-20 w-full overflow-x-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-600/20 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/10 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-white/90">
                Industries We Serve
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Industry-Focused{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Solutions
              </span>
            </h1>

            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Delivering customized digital solutions across multiple industries
              using cutting-edge technologies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== INDUSTRIES GRID ===== */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {industryCategories.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 2) * 0.1 }}
                className="group bg-slate-50 dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 hover:border-cyan-300 dark:hover:border-cyan-600 transition-all hover:shadow-xl"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${industry.color} flex items-center justify-center mb-6`}
                >
                  <industry.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {industry.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {industry.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {industry.domains.map((domain, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white dark:bg-slate-700 text-sm text-slate-700 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-600"
                    >
                      {domain}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "8+", label: "Industries" },
              { value: "50+", label: "Industry Solutions" },
              { value: "100+", label: "Projects Delivered" },
              { value: "100%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-cyan-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
