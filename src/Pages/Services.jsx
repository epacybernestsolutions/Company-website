import React from "react";

import { motion } from "framer-motion";
import {
  Code,
  Cpu,
  Bot,
  Globe,
  Wrench,
  GraduationCap,
  Layout,
  FileText,
  BookOpen,
  Settings,
  Palette,
  MessageSquare,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import CTASection from "../Components/website/CTASection";

const services = [
  {
    icon: Code,
    title: "Project Development",
    description:
      "End-to-end custom software development from concept to deployment, tailored to your specific business requirements.",
    features: [
      "Custom Web Applications",
      "Mobile App Development",
      "Enterprise Software",
      "API Development",
    ],
  },
  {
    icon: Settings,
    title: "Deployment & Implementation",
    description:
      "Seamless deployment and integration of solutions into your existing infrastructure with minimal disruption.",
    features: [
      "Cloud Deployment",
      "On-premise Setup",
      "CI/CD Pipeline",
      "System Integration",
    ],
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description:
      "Ongoing maintenance, updates, and technical support to ensure your systems run smoothly and securely.",
    features: [
      "24/7 Technical Support",
      "Performance Optimization",
      "Security Updates",
      "Bug Fixes",
    ],
  },
  {
    icon: Bot,
    title: "Robotics Solutions",
    description:
      "Custom robotics design, prototyping, and industrial automation systems for manufacturing and research.",
    features: [
      "Robot Prototyping",
      "Industrial Automation",
      "Motion Control",
      "Sensor Integration",
    ],
  },
  {
    icon: Layout,
    title: "Website Development",
    description:
      "Modern, responsive websites and web applications built with the latest technologies and best practices.",
    features: [
      "Corporate Websites",
      "E-commerce Platforms",
      "Web Portals",
      "Progressive Web Apps",
    ],
  },
  {
    icon: Palette,
    title: "UI/UX Design & Branding",
    description:
      "User-centered design solutions that create engaging experiences and strengthen your brand identity.",
    features: [
      "UI/UX Design",
      "Brand Identity",
      "Design Systems",
      "Prototyping",
    ],
  },
  {
    icon: FileText,
    title: "Paper Write-ups & Publications",
    description:
      "Professional technical writing and research publication support for academic and industry papers.",
    features: [
      "Research Papers",
      "Technical Documentation",
      "Journal Publications",
      "Conference Papers",
    ],
  },
  {
    icon: BookOpen,
    title: "PhD Thesis Support",
    description:
      "Comprehensive support for doctoral research including methodology, implementation, and documentation.",
    features: [
      "Research Methodology",
      "Implementation Support",
      "Data Analysis",
      "Thesis Writing",
    ],
  },
  {
    icon: GraduationCap,
    title: "Technical Training",
    description:
      "Hands-on training programs in emerging technologies for students and professionals.",
    features: [
      "AI/ML Training",
      "IoT Workshops",
      "Embedded Systems",
      "Programming Courses",
    ],
  },
  {
    icon: MessageSquare,
    title: "Aptitude & Reasoning Training",
    description:
      "Skill development programs focused on logical reasoning, aptitude, and problem-solving abilities.",
    features: [
      "Aptitude Tests",
      "Logical Reasoning",
      "Verbal Skills",
      "Interview Prep",
    ],
  },
  {
    icon: Globe,
    title: "Academic & Industrial Guidance",
    description:
      "Expert consultation for bridging the gap between academic research and industrial applications.",
    features: [
      "Career Counseling",
      "Project Guidance",
      "Industry Connect",
      "Mentorship",
    ],
  },
  {
    icon: Cpu,
    title: "Hardware Solutions",
    description:
      "Custom hardware design, embedded systems development, and IoT device prototyping.",
    features: [
      "PCB Design",
      "Embedded Systems",
      "IoT Devices",
      "Hardware Prototyping",
    ],
  },
];

export default function Services() {
  return (
    <main className="pt-20 w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/10 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-white/90">
                Our Services
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Comprehensive Technology{" "}
              <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                Solutions
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              From software development to robotics, training to research support
              — we offer end-to-end services to transform your ideas into reality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 3) * 0.1 }}
                className="group bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all hover:shadow-xl"
              >
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
                    >
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
