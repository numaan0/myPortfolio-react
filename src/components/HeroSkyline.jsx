import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const buildings = [
  { x: 0, w: 70, h: 90, windows: 6 },
  { x: 74, w: 46, h: 140, windows: 10 },
  { x: 124, w: 60, h: 70, windows: 5 },
  { x: 188, w: 40, h: 175, windows: 14 },
  { x: 232, w: 80, h: 110, windows: 8 },
  { x: 316, w: 50, h: 200, windows: 16 },
  { x: 370, w: 66, h: 85, windows: 6 },
  { x: 440, w: 44, h: 155, windows: 12 },
  { x: 488, w: 90, h: 120, windows: 9 },
  { x: 582, w: 54, h: 190, windows: 15 },
  { x: 640, w: 70, h: 95, windows: 7 },
  { x: 714, w: 46, h: 165, windows: 13 },
  { x: 764, w: 84, h: 105, windows: 8 },
  { x: 852, w: 56, h: 210, windows: 17 },
  { x: 912, w: 60, h: 80, windows: 6 },
  { x: 976, w: 44, h: 150, windows: 11 },
  { x: 1024, w: 88, h: 115, windows: 9 },
  { x: 1116, w: 52, h: 185, windows: 14 },
  { x: 1172, w: 68, h: 90, windows: 7 },
  { x: 1244, w: 46, h: 160, windows: 12 },
  { x: 1294, w: 82, h: 100, windows: 8 },
  { x: 1380, w: 60, h: 130, windows: 10 },
];

const swingArcs = [
  { d: "M40,40 Q380,260 760,60", delay: 0 },
  { d: "M420,70 Q760,300 1140,90", delay: 1.1 },
  { d: "M900,50 Q1180,280 1420,80", delay: 2.2 },
];

const windowRects = (building, buildingIndex) => {
  const rects = [];
  const cols = Math.max(2, Math.round(building.w / 16));
  const rows = Math.max(2, Math.round(building.h / 22));
  let count = 0;

  for (let row = 0; row < rows && count < building.windows; row += 1) {
    for (let col = 0; col < cols && count < building.windows; col += 1) {
      if ((row + col + buildingIndex) % 3 === 0) {
        rects.push({
          key: `${buildingIndex}-${row}-${col}`,
          x: building.x + 8 + col * 14,
          y: 14 + row * 20,
          delay: ((row + col + buildingIndex) % 5) * 0.6,
        });
        count += 1;
      }
    }
  }

  return rects;
};

const HeroSkyline = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] min-h-[220px] overflow-hidden opacity-80"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 300"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="heroSwingGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E11D2E" stopOpacity="0" />
            <stop offset="50%" stopColor="#00F0FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#E11D2E" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroSkylineFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#050505" stopOpacity="0" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {!shouldReduceMotion &&
          swingArcs.map(({ d, delay }, index) => (
            <g key={index}>
              <path d={d} fill="none" stroke="#00F0FF" strokeOpacity="0.08" strokeWidth="1" />
              <motion.path
                d={d}
                fill="none"
                stroke="url(#heroSwingGradient)"
                strokeWidth="1.6"
                pathLength={1}
                strokeDasharray="0.05 1"
                animate={{ strokeDashoffset: [0, -1] }}
                transition={{ duration: 3.4, delay, repeat: Infinity, ease: "linear" }}
              />
            </g>
          ))}

        {buildings.map((building, index) => (
          <g key={building.x}>
            <rect
              x={building.x}
              y={300 - building.h}
              width={building.w}
              height={building.h}
              fill="#050505"
              stroke="rgba(255,255,255,0.05)"
            />
            {windowRects(building, index).map(({ key, x, y, delay }) => (
              <motion.rect
                key={key}
                x={x}
                y={300 - building.h + y}
                width="4"
                height="6"
                fill={index % 2 === 0 ? "#00F0FF" : "#E11D2E"}
                initial={{ opacity: 0.15 }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { opacity: [0.15, 0.85, 0.15] }
                }
                transition={{ duration: 4.5, delay, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </g>
        ))}

        <rect x="0" y="0" width="1440" height="300" fill="url(#heroSkylineFade)" />
      </svg>
    </div>
  );
};

export default HeroSkyline;
