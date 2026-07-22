import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

const webNodes = [
  { id: 1, left: "9%", top: "18%", size: "h-2 w-2", delay: "0s" },
  { id: 2, left: "23%", top: "68%", size: "h-1.5 w-1.5", delay: "1.3s" },
  { id: 3, left: "42%", top: "31%", size: "h-2.5 w-2.5", delay: "0.5s" },
  { id: 4, left: "67%", top: "16%", size: "h-1.5 w-1.5", delay: "1.8s" },
  { id: 5, left: "82%", top: "58%", size: "h-2 w-2", delay: "0.9s" },
  { id: 6, left: "54%", top: "82%", size: "h-1.5 w-1.5", delay: "2.2s" },
];

const SpiderVerseBackdrop = () => {
  const backdropRef = useRef(null);
  const frameRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const cityY = useTransform(scrollY, [0, 2400], [0, -80]);
  const webY = useTransform(scrollY, [0, 2400], [0, 60]);

  useEffect(() => {
    const backdrop = backdropRef.current;

    if (!backdrop) {
      return undefined;
    }

    const handlePointerMove = (event) => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = requestAnimationFrame(() => {
        backdrop.style.setProperty("--mouse-x", `${event.clientX}px`);
        backdrop.style.setProperty("--mouse-y", `${event.clientY}px`);
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={backdropRef}
      className="spider-verse-backdrop fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="spider-verse-base absolute inset-0" />
      <motion.div
        className="spider-verse-city absolute inset-x-0 bottom-0 h-1/2"
        style={shouldReduceMotion ? undefined : { y: cityY }}
      />
      <motion.div
        className="spider-verse-web absolute inset-0"
        style={shouldReduceMotion ? undefined : { y: webY }}
      />
      <div className="spider-verse-scan absolute inset-0" />
      <div className="spider-verse-cursor absolute inset-0" />

      {webNodes.map(({ id, left, top, size, delay }) => (
        <span
          key={id}
          className={`spider-verse-node absolute ${size} rounded-full bg-webCyan shadow-[0_0_18px_rgba(0,240,255,0.8)]`}
          style={{ left, top, animationDelay: delay }}
        />
      ))}
    </div>
  );
};

export default SpiderVerseBackdrop;
