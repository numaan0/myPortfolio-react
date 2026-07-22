import React from "react";
import { motion } from "framer-motion";

const About = () => {
  const strengths = [
    "Production full-stack applications",
    "AI-assisted engineering workflows",
    "Backend architecture and APIs",
    "Cloud deployment and optimization",
  ];

  return (
    <section
      name="about"
      className="relative w-full bg-black/55 py-24 text-white backdrop-blur-[1px]"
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
            About Me
          </p>
          <h2 className="inline text-4xl font-black text-white sm:text-5xl">
            Engineer with full-system ownership.
          </h2>
          <div className="mt-4 h-1 w-28 bg-gradient-to-r from-spiderRed to-webCyan" />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-lg border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/30 sm:p-8"
          >
            <p className="text-lg leading-8 text-gray-200">
              I'm a Full Stack Engineer with 3+ years of experience building
              production applications using React, FastAPI/Flask, PostgreSQL,
              AWS, and modern AI tooling.
            </p>

            <p className="mt-6 text-lg leading-8 text-gray-300">
              Rather than simply writing features, I enjoy owning products from
              architecture and APIs to deployment, monitoring, and optimization.
            </p>

            <p className="mt-6 text-lg leading-8 text-gray-300">
              Recently I've been exploring AI-assisted software engineering,
              autonomous coding workflows, recommendation engines, and developer
              automation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-lg border border-webCyan/20 bg-spiderDark/70 p-6 shadow-[0_0_40px_rgba(0,240,255,0.08)]"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-spiderRed">
              What I Do
            </p>

            <ul className="mt-6 space-y-4">
              {strengths.map((strength) => (
                <li
                  key={strength}
                  className="flex items-center gap-3 text-sm font-medium text-gray-200"
                >
                  <span className="h-2 w-2 rounded-full bg-webCyan shadow-[0_0_14px_rgba(0,240,255,0.8)]" />
                  {strength}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
