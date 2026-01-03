import { motion } from "framer-motion";
import {
  Cpu,
  Monitor,
  Bot,
  BookOpen,
  Zap,
  Building2,
  Factory,
  GraduationCap,
  Stethoscope,
  ShoppingCart,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import CTASection from "../Components/website/CTASection";

const applications = [
  {
    icon: Cpu,
    title: "Hardware Solutions",
    description:
      "Custom hardware design, embedded systems, PCB development, and IoT device prototyping for various industrial and consumer applications.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format",
  },
  {
    icon: Monitor,
    title: "IT & Software Platforms",
    description:
      "Enterprise software, web applications, mobile apps, and cloud platforms tailored to your business needs.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format",
  },
  {
    icon: Bot,
    title: "Smart Automation & Robotics",
    description:
      "Industrial automation, robotic systems, and smart manufacturing solutions for improved efficiency and productivity.",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format",
  },
  {
    icon: BookOpen,
    title: "Research & Academic Systems",
    description:
      "Research tools, academic platforms, and educational technology solutions for institutions and researchers.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&auto=format",
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description:
      "Complete digital transformation services to modernize legacy systems and adopt new technologies.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format",
  },
];

const industries = [
  { icon: Building2, name: "Enterprise", desc: "Corporate solutions" },
  { icon: Factory, name: "Manufacturing", desc: "Industrial automation" },
  { icon: GraduationCap, name: "Education", desc: "EdTech platforms" },
  { icon: Stethoscope, name: "Healthcare", desc: "Medical systems" },
  { icon: ShoppingCart, name: "Retail", desc: "E-commerce solutions" },
  { icon: Zap, name: "Energy", desc: "Smart grid systems" },
];

export default function Applications() {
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
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/10 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-white/90">
                Applications
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Real-World{" "}
              <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                Applications
              </span>
            </h1>

            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Our technology solutions power diverse industries and applications,
              driving innovation and efficiency across sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-24">
            {applications.map((app, index) => (
              <motion.div
                key={app.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6">
                    <app.icon className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                    {app.title}
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
                    {app.description}
                  </p>
                  <button className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium hover:gap-3 transition-all">
                    Learn more <ArrowRight className="w-5 h-5" />
                  </button>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    <img
                      src={app.image}
                      alt={app.title}
                      loading="lazy"
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Industries We Serve
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Our solutions span across multiple industries, delivering value and
              innovation.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
              >
                <div className="w-12 h-12 mx-auto bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
                  <industry.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                  {industry.name}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {industry.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
