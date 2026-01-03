import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Monitor,
  Smartphone,
  Layers,
  ThumbsUp,
} from "lucide-react";
import { Award, Briefcase, Cpu, Smile } from "lucide-react";

import meetingBg from "../../assets/meeting.jpg";

function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const numericValue = parseInt(value, 10);
      const duration = 2000;
      const start = performance.now();

      const animate = (time) => {
        const progress = Math.min((time - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.floor(eased * numericValue));
        if (progress < 1) requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

const stats = [
  {
    icon: Monitor,
    value: 9,
    suffix: "+",
    label: "Years of Web Experience",
  },
  {
    icon: Smartphone,
    value: 9,
    suffix: "+",
    label: "Years of Mobile Experience",
  },
  {
    icon: Layers,
    value: 150,
    suffix: "+",
    label: "Quality Websites",
  },
  {
    icon: ThumbsUp,
    value: 5000,
    suffix: "+",
    label: "Happy Clients",
  },
  {
    icon: Award,
    value: 10,
    suffix: "+",
    label: "Years of Excellence",
  },
  {
    icon: Briefcase,
    value: 50,
    suffix: "+",
    label: "Projects Completed",
  },
  {
    icon: Cpu,
    value: 15,
    suffix: "+",
    label: "Technologies Mastered",
  },
  {
    icon: Smile,
    value: 100,
    suffix: "%",
    label: "Client Satisfaction",
  },
];

export default function StatsSection() {
  return (
    <section className="relative min-h-[480px] py-10 overflow-hidden">
      {/* 🔹 Background Image */}
      <div className="absolute inset-0">
        <img
          src={meetingBg}
          alt="Meeting"
          className="w-full h-full object-cover"
        />
        {/* Teal Overlay */}
        <div className="absolute inset-0 bg-cyan-600/85" />
      </div>

      {/* 🔹 Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-widest text-white uppercase">
            Some Facts About Us
          </h2>
          <div className="flex items-center justify-center mt-4">
            <div className="h-px w-16 bg-white/60" />
            <div className="w-3 h-3 border border-white rotate-45 mx-3" />
            <div className="h-px w-16 bg-white/60" />
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="flex flex-col items-center"
              >
                <Icon className="w-10 h-10 text-white mb-4" />

                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>

                <div className="w-12 h-px bg-white/60 mb-3" />

                <p className="text-sm sm:text-base text-white uppercase tracking-wide">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
