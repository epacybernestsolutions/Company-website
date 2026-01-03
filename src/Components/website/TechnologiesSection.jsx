import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Cpu,
  Database,
  Cloud,
  Workflow,
  CircuitBoard,
  Blocks,
  Globe,
  Terminal,
  Layers,
  BarChart3,
  Link2,
} from "lucide-react";
import AnimatedHoverCard from "./AnimatedHoverCard";

/* 🔹 Technologies We Master */
const technologies = [
  { icon: Brain, name: "Artificial Intelligence", color: "text-purple-600", animation: "ai" },
  { icon: Cpu, name: "Embedded Systems", color: "text-blue-600", animation: "chip" },
  { icon: CircuitBoard, name: "VLSI Design", color: "text-green-600", animation: "chip" },
  { icon: Globe, name: "IoT Solutions", color: "text-cyan-600", animation: "iot" },
  { icon: Database, name: "Database Systems", color: "text-orange-600", animation: "database" },
  { icon: Cloud, name: "Cloud & DevOps", color: "text-sky-600", animation: "cloud" },
  { icon: Workflow, name: "LangGraph & LLMs", color: "text-pink-600", animation: "ai" },
  { icon: Blocks, name: "Blockchain & Web3", color: "text-indigo-600", animation: "blockchain" },
  { icon: Terminal, name: "Modern Frameworks", color: "text-emerald-600", animation: "code" },
  { icon: Layers, name: "Microservices", color: "text-amber-600", animation: "gear" },
  { icon: BarChart3, name: "Data Analytics", color: "text-red-600", animation: "database" },
  { icon: Link2, name: "API Integration", color: "text-violet-600", animation: "code" },
];

/* 🔹 Technologies We Work With (logos) */
const techLogos = [
  { name: "Next.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "PHP", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "Tailwind", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
  { name: "WordPress", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg" },
  { name: "HTML5", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "Bootstrap", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "JavaScript", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Java", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "Spring", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
  { name: "MySQL", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Git", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "Angular", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
];

export default function TechnologiesSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 🔹 Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-3">
            Technologies We Cover
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Modern tools and platforms we use to build scalable digital solutions
          </p>
        </motion.div>

        {/* 🔹 Scrolling Logos */}
        <div className="relative overflow-hidden mb-20">
          <motion.div
            className="flex gap-12 items-center"
            animate={{ x: ["0%", "-100%"] }}
            transition={{
              repeat: Infinity,
              duration: 22,
              ease: "linear",
            }}
          >
            {[...techLogos, ...techLogos].map((tech, i) => (
              <div
                key={i}
                className="flex items-center justify-center min-w-[100px] opacity-80 hover:opacity-100 transition"
              >
                <img
                  src={tech.url}
                  alt={tech.name}
                  className="h-14 w-auto object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* 🔹 Technologies We Master */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
            Technologies We Master
          </h3>
          <p className="text-slate-600 max-w-xl mx-auto">
            Deep expertise across software, cloud, hardware, and data domains
          </p>
        </motion.div>

        {/* 🔹 Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <AnimatedHoverCard
                animationType={tech.animation}
                className="group p-6 bg-white rounded-2xl border border-slate-200 hover:border-cyan-400 transition-all duration-300 shadow hover:shadow-lg text-center"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-slate-100 group-hover:bg-cyan-50 flex items-center justify-center mb-4 transition-colors">
                  <tech.icon className={`w-6 h-6 ${tech.color}`} />
                </div>
                <h3 className="text-sm font-semibold text-slate-700 group-hover:text-cyan-600 transition-colors">
                  {tech.name}
                </h3>
              </AnimatedHoverCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
