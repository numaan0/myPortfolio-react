import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import AITripPlanner from "../assets/portfolio/AITripPlanner.jpg";
import proofMint from "../assets/portfolio/proofmint.jpg";

const TiltCard = ({ children, className, ...props }) => {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 220, damping: 22 });
  const springRotateY = useSpring(rotateY, { stiffness: 220, damping: 22 });

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 8);
    rotateX.set(py * -8);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        shouldReduceMotion
          ? undefined
          : { rotateX: springRotateX, rotateY: springRotateY, transformPerspective: 1000 }
      }
      className={className}
      {...props}
    >
      {children}
    </motion.article>
  );
};

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      src: AITripPlanner,
      title: "AI Travel Genius",
      description:
        "An AI-powered travel planner that generates personalized itineraries with a modern responsive React experience.",
      highlights: [
        "AI itinerary generation",
        "Dynamic recommendations",
        "Modern React architecture",
        "Responsive UI",
      ],
      liveLink: "https://aitravelgenius.netlify.app/",
      codeLink: "https://github.com/numaan0/ai-travel-genius-datadog",
    },
    {
      id: 2,
      src: proofMint,
      title: "Proof Mint",
      description:
        "A hackathon project focused on blockchain-based proof minting, built as a working prototype for verifiable digital records.",
      highlights: [
        "Hackathon build",
        "Blockchain prototype",
        "Digital proof minting",
        "JavaScript implementation",
      ],
      liveLink: "https://proofmint.netlify.app/",
      codeLink: "https://github.com/numaan0/proof-mint-blockchain",
      label: "Hackathon Project",
    },
  ];

  return (
    <section
      name="portfolio"
      className="relative w-full bg-black/45 py-24 text-white backdrop-blur-[1px]"
    >
      <div className="mx-auto flex w-full max-w-screen-xl flex-col gap-10 px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-webCyan">
            Selected Projects
          </p>
          <h2 className="inline text-4xl font-black text-white sm:text-5xl">
            Recent work with real product depth.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            A focused selection of AI, automation, and full-stack projects.
          </p>
          <div className="mt-4 h-1 w-28 bg-gradient-to-r from-spiderRed to-webCyan" />
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-1">
          {projects.map(
            ({
              id,
              src,
              title,
              description,
              highlights,
              liveLink,
              codeLink,
              label = "AI Product",
            }) => (
              <TiltCard
                key={id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="group relative grid overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-1 hover:border-webCyan/40 lg:grid-cols-[1.1fr_0.9fr]"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-spiderRed via-webCyan to-transparent opacity-80" />
                <div className="relative min-h-[260px] overflow-hidden">
                  {src ? (
                    <img
                      src={src}
                      alt={`${title} project preview`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full min-h-[260px] items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(225,29,46,0.34),transparent_30%),radial-gradient(circle_at_70%_70%,rgba(0,240,255,0.22),transparent_32%),linear-gradient(135deg,#050505,#0A1F44_58%,#111111)]">
                      <div className="relative h-44 w-44 rounded-full border border-webCyan/30 shadow-[0_0_70px_rgba(0,240,255,0.18)]">
                        <div className="absolute inset-6 rounded-full border border-spiderRed/40" />
                        <div className="absolute inset-x-0 top-1/2 h-px bg-webCyan/50" />
                        <div className="absolute inset-y-0 left-1/2 w-px bg-spiderRed/50" />
                        <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-md border border-white/20 bg-white/10 shadow-[0_0_32px_rgba(225,29,46,0.28)] backdrop-blur" />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-spiderDark via-transparent to-transparent opacity-70" />
                  <div className="absolute left-5 top-5 rounded-md border border-webCyan/30 bg-spiderDark/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-webCyan backdrop-blur">
                    {label}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-8 p-6 sm:p-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-spiderRed">
                      Live Project
                    </p>
                    <h3 className="mt-3 text-3xl font-black text-white">
                      {title}
                    </h3>
                    <p className="mt-4 text-base leading-7 text-gray-300">
                      {description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-md border border-white/10 bg-spiderDark/70 px-3 py-2 text-sm font-medium text-gray-200"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-md border border-webCyan/40 bg-spiderRed px-5 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(225,29,46,0.24)] transition duration-300 hover:-translate-y-1 hover:border-webCyan hover:shadow-[0_0_28px_rgba(0,240,255,0.18)] focus:outline-none focus:ring-2 focus:ring-webCyan"
                    >
                      View Live
                    </a>
                    <a
                      href={codeLink}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-md border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:border-webCyan/50 hover:bg-white/[0.07] focus:outline-none focus:ring-2 focus:ring-webCyan"
                    >
                      View Code
                    </a>
                  </div>
                </div>
              </TiltCard>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
