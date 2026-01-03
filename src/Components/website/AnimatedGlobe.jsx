import React from "react";

import { useMemo } from "react";
import { motion } from "framer-motion";

export default function AnimatedGlobe() {
  // Generate random dots once
  const dots = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        id: i,
        cx: Math.random() * 100,
        cy: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 2 + Math.random() * 2,
      })),
    []
  );

  // Generate connection lines once
  const lines = useMemo(
    () =>
      Array.from({ length: 15 }, (_, i) => ({
        id: i,
        x1: 20 + Math.random() * 60,
        y1: 20 + Math.random() * 60,
        x2: 20 + Math.random() * 60,
        y2: 20 + Math.random() * 60,
        delay: Math.random() * 3,
      })),
    []
  );

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Outer glow rings */}
      <motion.div
        className="absolute w-[90%] h-[90%] rounded-full border border-blue-500/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute w-[80%] h-[80%] rounded-full border border-blue-400/15"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute w-[70%] h-[70%] rounded-full border-2 border-blue-500/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Main Globe */}
      <div className="relative w-[60%] h-[60%]">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <radialGradient id="globeGradient" cx="30%" cy="30%">
              <stop offset="0%" stopColor="#1e3a5f" />
              <stop offset="50%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>

            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
              <stop offset="50%" stopColor="#60a5fa" stopOpacity="1" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Globe base */}
          <circle cx="50" cy="50" r="45" fill="url(#globeGradient)" />

          {/* Horizontal wireframe */}
          {[20, 35, 50, 65, 80].map((y, i) => (
            <ellipse
              key={`h-${i}`}
              cx="50"
              cy="50"
              rx={Math.sqrt(45 * 45 - (y - 50) * (y - 50))}
              ry="5"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="0.3"
              opacity="0.3"
              transform={`translate(0, ${y - 50})`}
            />
          ))}

          {/* Vertical wireframe */}
          {[0, 30, 60, 90, 120, 150].map((angle, i) => (
            <ellipse
              key={`v-${i}`}
              cx="50"
              cy="50"
              rx="8"
              ry="45"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="0.3"
              opacity="0.3"
              transform={`rotate(${angle}, 50, 50)`}
            />
          ))}

          {/* Animated dots */}
          {dots.map((dot) => (
            <motion.circle
              key={dot.id}
              cx={50 + (dot.cx - 50) * 0.8}
              cy={50 + (dot.cy - 50) * 0.8}
              r="0.8"
              fill="#60a5fa"
              initial={{ opacity: 0.2 }}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{
                duration: dot.duration,
                delay: dot.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Connection lines */}
          {lines.map((line) => (
            <motion.line
              key={line.id}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="url(#lineGradient)"
              strokeWidth="0.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0, 1, 0], opacity: [0, 0.6, 0] }}
              transition={{
                duration: 3,
                delay: line.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Highlight */}
          <circle cx="35" cy="35" r="15" fill="white" opacity="0.05" />

          {/* Border glow */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1"
            opacity="0.5"
            filter="url(#glow)"
          />
        </svg>

        {/* Orbiting particles */}
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-1/2 w-2 h-2 bg-orange-500 rounded-full shadow-lg shadow-orange-500/50 -translate-x-1/2 -translate-y-1/2" />
        </motion.div>

        <motion.div
          className="absolute inset-0"
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute bottom-0 left-1/2 w-1.5 h-1.5 bg-blue-400 rounded-full shadow-lg shadow-blue-400/50 -translate-x-1/2 translate-y-1/2" />
        </motion.div>

        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-1/2 right-0 w-1 h-1 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50 translate-x-1/2 -translate-y-1/2" />
        </motion.div>
      </div>

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/60 rounded-full"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
