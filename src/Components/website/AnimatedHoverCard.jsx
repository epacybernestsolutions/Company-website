import React from "react";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Animation variants for different card types
const animations = {
  ai: (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20">
      {[...Array(8)].map((_, i) => (
        <g key={i}>
          <motion.circle
            cx={30 + (i % 4) * 45}
            cy={40 + Math.floor(i / 4) * 120}
            r="4"
            fill="#60a5fa"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 0.8] }}
            transition={{
              duration: 1.5,
              delay: i * 0.1,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />
          {i < 4 && (
            <motion.line
              x1={30 + (i % 4) * 45}
              y1={40}
              x2={30 + i * 45}
              y2={160}
              stroke="#3b82f6"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1] }}
              transition={{
                duration: 1,
                delay: i * 0.15,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            />
          )}
        </g>
      ))}

      <motion.circle
        cx="100"
        cy="100"
        r="30"
        fill="none"
        stroke="#8b5cf6"
        strokeWidth="2"
        initial={{ scale: 0.8, opacity: 0.8 }}
        animate={{ scale: [0.8, 1.5, 0.8], opacity: [0.8, 0, 0.8] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </svg>
  ),

  iot: (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20">
      <motion.circle
        cx="100"
        cy="100"
        r="8"
        fill="#06b6d4"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const x = 100 + 60 * Math.cos((angle * Math.PI) / 180);
        const y = 100 + 60 * Math.sin((angle * Math.PI) / 180);
        return (
          <g key={i}>
            <motion.line
              x1="100"
              y1="100"
              x2={x}
              y2={y}
              stroke="#06b6d4"
              strokeWidth="1"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1, 0] }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            />
            <motion.rect
              x={x - 6}
              y={y - 6}
              width="12"
              height="12"
              rx="2"
              fill="#0ea5e9"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1, 1] }}
              transition={{
                duration: 0.5,
                delay: i * 0.2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            />
            <motion.circle
              cx={x}
              cy={y}
              r="15"
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="1"
              initial={{ scale: 0.5, opacity: 0.6 }}
              animate={{
                scale: [0.5, 1.5, 0.5],
                opacity: [0.6, 0, 0.6],
              }}
              transition={{
                duration: 2,
                delay: i * 0.3,
                repeat: Infinity,
              }}
            />
          </g>
        );
      })}
    </svg>
  ),

  robotics: (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20">
      <motion.rect
        x="80"
        y="70"
        width="40"
        height="50"
        rx="4"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
      />
      <motion.circle
        cx="100"
        cy="50"
        r="15"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1, 1] }}
        transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 2.2 }}
      />
      {[70, 130].map((x, i) => (
        <motion.line
          key={i}
          x1={i === 0 ? 80 : 120}
          y1="85"
          x2={x}
          y2="100"
          stroke="#f87171"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{
            pathLength: [0, 1],
            x2: [x, x + (i === 0 ? -10 : 10), x],
          }}
          transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
        />
      ))}
      <motion.circle
        cx="100"
        cy="95"
        r="8"
        fill="#ef4444"
        animate={{
          opacity: [0.4, 1, 0.4],
          scale: [0.9, 1.1, 0.9],
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </svg>
  ),

  // (Other animation types unchanged — kept as-is from your original code)
};

export default function AnimatedHoverCard({
  children,
  animationType = "ai",
  className = "",
  ...props
}) {
  const [isHovered, setIsHovered] = useState(false);

  const handleEnter = useCallback(() => setIsHovered(true), []);
  const handleLeave = useCallback(() => setIsHovered(false), []);

  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      {...props}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none z-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {animations[animationType] || animations.ai}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
