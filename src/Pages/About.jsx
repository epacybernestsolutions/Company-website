import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Heart,
  Lightbulb,
  Shield,
  Users,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import StatsSection from "../Components/website/StatsSection";
import CTASection from "../Components/website/CTASection";

const LOGO_URL =
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_69411e7b9b078744692ce16d/f1df6803e_image.png";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    description:
      "We constantly push boundaries to deliver cutting-edge solutions that transform industries.",
  },
  {
    icon: Shield,
    title: "Security & Trust",
    description:
      "Building secure, reliable systems that our clients can depend on for their critical operations.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description:
      "We work as an extension of your team, ensuring your success is our primary measure of achievement.",
  },
  {
    icon: Heart,
    title: "Quality Excellence",
    description:
      "Every project receives our full dedication, ensuring exceptional quality in every deliverable.",
  },
];

const timeline = [
  {
    year: "2025",
    title: "Founded",
    description: "EPA-CyberNest Solutions established in Hyderabad, India",
  },
  {
    year: "2025",
    title: "First Projects",
    description:
      "Launched initial software and hardware solutions for enterprises",
  },
  {
    year: "2025",
    title: "AI Division",
    description:
      "Expanded into AI/ML solutions and generative AI platforms",
  },
  {
    year: "2025",
    title: "Growing Team",
    description:
      "Building a talented team of engineers and researchers",
  },
];

export default function About() {
  return (
    <main className="pt-20 w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  About Us
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                Building the Future of{" "}
                <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                  Technology
                </span>
              </h1>

              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                Founded in 2025, EPA-CyberNest Solutions Pvt Ltd is a technology
                startup based in Hyderabad, India. We specialize in creating
                intelligent software, hardware, AI, IoT, and robotics solutions
                that drive global productivity and innovation.
              </p>

              <div className="space-y-3">
                {[
                  "Cutting-edge technology solutions",
                  "Expert team with 10+ years experience",
                  "End-to-end project delivery",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="text-slate-700 dark:text-slate-300">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            >
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-2xl shadow-blue-500/10">
                <img
                  src={LOGO_URL}
                  alt="EPA-CyberNest Logo"
                  loading="lazy"
                  className="w-full max-w-sm mx-auto"
                />
                <div className="text-center mt-6">
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    Secure. Smart. Digital.
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 mt-2">
                    Our tagline reflects our commitment to building secure,
                    intelligent, and digitally transformative solutions.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-10 text-white"
          >
            <Target className="w-8 h-8 mb-4" />
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-blue-100">
              To empower businesses and individuals with innovative technology
              solutions that solve real-world problems and create sustainable
              value.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-10 text-white"
          >
            <Eye className="w-8 h-8 mb-4" />
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-orange-100">
              To become a global leader in technology innovation, delivering
              transformative solutions across industries worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              These principles guide everything we do and define who we are.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-xl"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              A startup born in 2025 with a vision to transform the technology
              landscape.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px h-full w-0.5 bg-blue-200 dark:bg-blue-800" />

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative mb-8 ${
                  index % 2 === 0
                    ? "pr-8 md:pr-0 md:pl-8 md:ml-1/2"
                    : "pl-8 md:pl-0 md:pr-8 md:mr-1/2 md:text-right"
                }`}
              >
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-white dark:border-slate-900" />
                <div
                  className={`bg-slate-50 dark:bg-slate-800 rounded-xl p-6 ${
                    index % 2 === 0 ? "md:ml-8" : "md:mr-8"
                  }`}
                >
                  <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                    {item.year}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mt-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <CTASection />
    </main>
  );
}
