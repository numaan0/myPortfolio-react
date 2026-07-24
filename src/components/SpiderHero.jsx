import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * SpiderHero
 * -----------------------------------------------------------------------
 * A decorative, self-contained hero accent: an upside-down, Spider-inspired
 * silhouette hanging from a single web thread that runs from the top of the
 * viewport down to the figure. Built entirely with custom SVG (no raster
 * image assets).
 *
 * Motion layers:
 *  - Swing: the whole assembly (thread + body) rotates gently around the
 *    thread's anchor point at the top, like a pendulum.
 *  - Breathing: the body silhouette (not the thread) scales subtly to
 *    simulate a slow breathing/idle motion.
 *  - Ambient glow: a soft blurred red glow sits behind the head/torso area.
 *
 * All motion respects prefers-reduced-motion via Framer Motion's
 * useReducedMotion hook.
 */
const SpiderHero = ({ className = "" }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-0 z-[6] flex justify-center ${className}`}
      aria-hidden="true"
    >
      {/* Swinging assembly: pivots from the thread's anchor point at the top */}
      <motion.div
        className="relative h-[52vh] w-36 origin-top sm:h-[62vh] sm:w-48 md:h-[68vh] md:w-56 lg:h-[72vh] lg:w-64"
        animate={shouldReduceMotion ? undefined : { rotate: [-4, 4, -4] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Soft red ambient glow behind the avatar */}
        <div
          className="absolute left-1/2 top-[62%] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-spiderRed/30 blur-3xl sm:h-44 sm:w-44 md:h-52 md:w-52"
          aria-hidden="true"
        />

        <svg
          className="relative h-full w-full overflow-visible"
          viewBox="0 0 240 440"
          preserveAspectRatio="xMidYMin meet"
        >
          <defs>
            <linearGradient id="spiderBodyGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1a1a1a" />
              <stop offset="55%" stopColor="#0b0b0f" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <linearGradient id="spiderThreadGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.45)" />
            </linearGradient>
          </defs>

          {/* Web thread: extends from the top of the viewport to the avatar's ankle */}
          <line
            x1="120"
            y1="0"
            x2="120"
            y2="62"
            stroke="url(#spiderThreadGradient)"
            strokeWidth="1.4"
          />

          {/* Breathing body group (scale animates independently from the swing) */}
          <motion.g
            fill="url(#spiderBodyGradient)"
            animate={shouldReduceMotion ? undefined : { scale: [1, 1.03, 1] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "120px 200px" }}
          >
            {/* Ankle cuff attached to the thread */}
            <path d="M108,62 L132,62 L128,76 L112,76 Z" />

            {/* Attached leg (relatively straight, running up to the thread) */}
            <path d="M112,76 L128,76 C130,104 126,132 121,152 C119,161 115,169 109,176 L99,169 C103,151 105,122 103,98 C103,88 105,80 112,76 Z" />

            {/* Bent leg, kicked out to the side */}
            <path d="M99,169 C80,176 60,181 48,196 C40,206 38,219 44,229 L58,223 C56,213 60,203 70,196 C82,189 96,183 106,179 Z" />

            {/* Torso, tapering from hips up to shoulders */}
            <path d="M96,179 C90,201 88,221 92,239 C96,253 106,263 120,265 C134,263 144,253 148,239 C152,221 150,201 144,179 C136,171 104,171 96,179 Z" />

            {/* Left arm, spread outward in a web-slinging pose */}
            <path d="M96,233 C70,239 45,236 28,249 C18,257 14,269 20,279 L34,273 C32,263 38,255 50,251 C68,245 86,241 100,239 Z" />

            {/* Right arm, mirrored */}
            <path d="M144,233 C170,239 195,236 212,249 C222,257 226,269 220,279 L206,273 C208,263 202,255 190,251 C172,245 154,241 140,239 Z" />

            {/* Neck */}
            <rect x="110" y="259" width="20" height="20" rx="8" />

            {/* Head */}
            <ellipse cx="120" cy="297" rx="26" ry="30" />

            {/* Mask lens eyes */}
            <path
              d="M100,289 Q112,279 122,287 Q112,297 100,289 Z"
              fill="#e6faff"
              opacity="0.92"
            />
            <path
              d="M140,289 Q128,279 118,287 Q128,297 140,289 Z"
              fill="#e6faff"
              opacity="0.92"
            />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
};

export default SpiderHero;
