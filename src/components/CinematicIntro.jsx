import React from "react";
import { motion } from "framer-motion";

const webLines = [
  { rotate: -34, delay: 0 },
  { rotate: -12, delay: 0.05 },
  { rotate: 10, delay: 0.1 },
  { rotate: 32, delay: 0.15 },
];

const CinematicIntro = ({ onFinish }) => {
  return (
    <motion.div
      key="cinematic-intro"
      role="button"
      tabIndex={0}
      aria-label="Skip intro animation"
      onClick={onFinish}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") onFinish();
      }}
      className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-spiderDark focus:outline-none"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
    >
      <div className="absolute inset-0 spider-verse-base opacity-90" aria-hidden="true" />

      <svg
        className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 opacity-70"
        viewBox="0 0 200 200"
        aria-hidden="true"
      >
        {webLines.map(({ rotate, delay }, index) => (
          <motion.line
            key={index}
            x1="100"
            y1="100"
            x2="100"
            y2="0"
            stroke="url(#introWebGradient)"
            strokeWidth="0.6"
            transform={`rotate(${rotate} 100 100)`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        <motion.circle
          cx="100"
          cy="100"
          r="26"
          fill="none"
          stroke="url(#introWebGradient)"
          strokeWidth="0.5"
          initial={{ pathLength: 0, opacity: 0, rotate: -90 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="introWebGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E11D2E" />
            <stop offset="100%" stopColor="#00F0FF" />
          </linearGradient>
        </defs>
      </svg>

      <motion.h1
        className="relative z-10 font-signature text-6xl text-white drop-shadow-[0_0_30px_rgba(225,29,46,0.45)] sm:text-7xl"
        initial={{ opacity: 0, y: 16, letterSpacing: "0.2em" }}
        animate={{ opacity: 1, y: 0, letterSpacing: "0em" }}
        transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={onFinish}
      >
        Numan
      </motion.h1>

      <motion.p
        className="absolute bottom-10 z-10 text-xs font-semibold uppercase tracking-[0.32em] text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        Click to skip
      </motion.p>
    </motion.div>
  );
};

export default CinematicIntro;
