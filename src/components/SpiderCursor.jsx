import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  useReducedMotion,
} from "framer-motion";

/**
 * SpiderCursor
 * -----------------------------------------------------------------------
 * Replaces the native pointer (on fine-pointer / desktop devices only) with
 * a small, smoothly-following crawling spider. The body position is driven
 * by spring-smoothed motion values so it glides behind the real cursor
 * instead of snapping to it, and it subtly tilts based on horizontal
 * movement velocity to sell the "scurrying" feel. Legs animate on an
 * independent, continuous loop to look like they're crawling regardless of
 * whether the cursor is currently moving.
 *
 * Automatically disabled for touch devices and for users who prefer
 * reduced motion (falls back to the native cursor in both cases).
 */
const SpiderCursor = () => {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  const velocityX = useVelocity(springX);
  const tilt = useTransform(velocityX, [-1200, 1200], [-22, 22], { clamp: true });

  const bodyClassRef = useRef(null);

  useEffect(() => {
    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: fine)").matches;

    if (!isFinePointer || shouldReduceMotion) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);
    document.body.classList.add("spider-cursor-active");

    const handleMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      document.body.classList.remove("spider-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldReduceMotion]);

  if (!enabled) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[200] h-8 w-8"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        rotate: tilt,
        opacity: visible ? 1 : 0,
      }}
      transition={{ opacity: { duration: 0.2 } }}
    >
      <svg
        ref={bodyClassRef}
        viewBox="0 0 60 60"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        {/* Legs: alternating groups animate a subtle crawl cycle */}
        <motion.g
          stroke="#0b0b0f"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
          animate={{ rotate: [0, 8, 0, -8, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "30px 30px" }}
        >
          <path d="M24,26 L8,16" />
          <path d="M22,30 L4,30" />
          <path d="M24,34 L8,44" />
          <path d="M36,26 L52,16" />
          <path d="M38,30 L56,30" />
          <path d="M36,34 L52,44" />
        </motion.g>

        {/* Body */}
        <ellipse cx="30" cy="34" rx="10" ry="8" fill="#0b0b0f" />
        <circle cx="30" cy="22" r="7" fill="#0b0b0f" />
        <circle cx="27" cy="20" r="1.4" fill="#E11D2E" />
        <circle cx="33" cy="20" r="1.4" fill="#E11D2E" />
      </svg>
    </motion.div>
  );
};

export default SpiderCursor;
