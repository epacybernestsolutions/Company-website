import React from "react";

import { motion } from "framer-motion";
import {
  Brain,
  Cloud,
  CircuitBoard,
  Blocks,
  Globe,
  Terminal,
  BarChart3,
  Sparkles,
  Bot,
} from "lucide-react";

import CTASection from "../Components/website/CTASection";

const techCategories = [
  {
    title: "Artificial Intelligence",
    description:
      "Cutting-edge AI solutions including machine learning, deep learning, and neural networks.",
    icon: Brain,
    color: "from-purple-500 to-purple-600",
    technologies: [
      "Generative AI",
      "Agentic AI Systems",
      "LangGraph",
      "LLM Orchestration",
      "Computer Vision",
      "NLP",
    ],
  },
  {
    title: "Embedded & Hardware",
    description:
      "Hardware design and embedded systems for IoT, automation, and custom applications.",
    icon: CircuitBoard,
    color: "from-green-500 to-green-600",
    technologies: [
      "Embedded Systems",
      "VLSI Design",
      "PCB Design",
      "MATLAB",
      "Microcontrollers",
      "FPGA",
    ],
  },
  {
    title: "Internet of Things",
    description:
      "Connected device ecosystems for smart homes, industries, and cities.",
    icon: Globe,
    color: "from-cyan-500 to-cyan-600",
    technologies: [
      "IoT Platforms",
      "Sensor Networks",
      "Edge Computing",
      "MQTT/CoAP",
      "Smart Devices",
      "Industrial IoT",
    ],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Scalable cloud infrastructure and modern DevOps practices.",
    icon: Cloud,
    color: "from-sky-500 to-sky-600",
    technologies: [
      "AWS",
      "Azure",
      "Google Cloud",
      "Docker",
      "Kubernetes",
      "CI/CD Pipelines",
    ],
  },
  {
    title: "Software Development",
    description:
      "Modern web and mobile application development frameworks.",
    icon: Terminal,
    color: "from-blue-500 to-blue-600",
    technologies: [
      "React",
      "Node.js",
      "Python",
      "Java",
      "Flutter",
      "FastAPI",
    ],
  },
  {
    title: "Data & Analytics",
    description:
      "Data engineering, analytics, and business intelligence solutions.",
    icon: BarChart3,
    color: "from-orange-500 to-orange-600",
    technologies: [
      "Data Engineering",
      "Big Data",
      "Analytics",
      "SQL/NoSQL",
      "Data Visualization",
      "ETL Pipelines",
    ],
  },
  {
    title: "Blockchain & Web3",
    description:
      "Decentralized applications and blockchain-based solutions.",
    icon: Blocks,
    color: "from-indigo-500 to-indigo-600",
    technologies: [
      "Smart Contracts",
      "DeFi",
      "NFTs",
      "Solidity",
      "Web3.js",
      "Ethereum",
    ],
  },
  {
    title: "Robotics",
    description:
      "Robotic systems design, programming, and automation.",
    icon: Bot,
    color: "from-red-500 to-red-600",
    technologies: [
      "ROS",
      "Motion Control",
      "Computer Vision",
      "Sensor Fusion",
      "Automation",
      "Path Planning",
    ],
  },
];

export default function Technologies() {
  return (
    <main className="pt-20 w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/10 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-white/90">
                Our Technologies
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Technologies We{" "}
              <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                Master
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Leveraging cutting-edge technologies across AI, IoT, embedded systems,
              and more to deliver innovative solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technologies Grid */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {techCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 2) * 0.1 }}
                className="group bg-slate-50 dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all hover:shadow-xl"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-6`}
                >
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {category.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white dark:bg-slate-700 text-sm text-slate-700 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "15+", label: "Technologies" },
              { value: "50+", label: "Tools & Frameworks" },
              { value: "8", label: "Domains" },
              { value: "100%", label: "Quality Focus" },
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
                <div className="text-blue-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
