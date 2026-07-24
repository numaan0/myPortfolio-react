import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const BURST_LIFETIME_MS = 3000;
const STRAND_COUNT = 8;

/**
 * A single expanding "web-shot" burst rendered at the click coordinates.
 * Strands radiate outward from the click point and fade/scale in, then the
 * whole burst fades out just before it's removed from the DOM.
 */
const WebBurst = ({ x, y }) => {
  const strands = Array.from({ length: STRAND_COUNT }, (_, index) => {
    const angle = (360 / STRAND_COUNT) * index;
    return { id: index, angle };
  });

  return (
    <motion.div
      className="pointer-events-none fixed z-[150]"
      style={{ left: x, top: y, translateX: "-50%", translateY: "-50%" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      exit={{ opacity: 0 }}
      transition={{ duration: BURST_LIFETIME_MS / 1000, times: [0, 0.12, 0.75, 1], ease: "easeOut" }}
    >
      <svg width="160" height="160" viewBox="-80 -80 160 160" className="overflow-visible">
        <defs>
          <radialGradient id="webBurstGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E11D2E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Radiating strands */}
        {strands.map(({ id, angle }) => (
          <motion.line
            key={id}
            x1="0"
            y1="0"
            x2="0"
            y2="-70"
            stroke="url(#webBurstGradient)"
            strokeWidth="1.6"
            strokeLinecap="round"
            transform={`rotate(${angle})`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}

        {/* Concentric connecting rings, appearing slightly staggered */}
        {[22, 42, 62].map((radius, index) => (
          <motion.circle
            key={radius}
            cx="0"
            cy="0"
            r={radius}
            fill="none"
            stroke="#00F0FF"
            strokeOpacity="0.5"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0, rotate: -90 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 0.4, delay: 0.08 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}

        {/* Central impact flash */}
        <motion.circle
          cx="0"
          cy="0"
          r="6"
          fill="#ffffff"
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: [0, 1.8, 1], opacity: [1, 0.9, 0] }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </svg>
    </motion.div>
  );
};

/**
 * WebClickBurst
 * -----------------------------------------------------------------------
 * Listens for clicks anywhere in the document (any element, any button) and
 * spawns a short-lived spider-web burst animation centered on the click
 * coordinates. Each burst automatically removes itself after
 * BURST_LIFETIME_MS (3s). Disabled entirely when the user prefers reduced
 * motion.
 */
const WebClickBurst = () => {
  const shouldReduceMotion = useReducedMotion();
  const [bursts, setBursts] = useState([]);
  const idRef = useRef(0);

  const handleClick = useCallback(
    (event) => {
      if (shouldReduceMotion) return;

      idRef.current += 1;
      const id = idRef.current;
      const burst = { id, x: event.clientX, y: event.clientY };

      setBursts((current) => [...current, burst]);

      setTimeout(() => {
        setBursts((current) => current.filter((item) => item.id !== id));
      }, BURST_LIFETIME_MS);
    },
    [shouldReduceMotion]
  );

  useEffect(() => {
    if (shouldReduceMotion) return undefined;

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [handleClick, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      {bursts.map((burst) => (
        <WebBurst key={burst.id} x={burst.x} y={burst.y} />
      ))}
    </AnimatePresence>
  );
};

export default WebClickBurst;
