import React from "react";
import { motion } from "framer-motion";
import html from "../assets/html.png";
import css from "../assets/css.png";
import javascript from "../assets/javascript.png";
import reactImage from "../assets/react.png";
import pythonlogo from "../assets/pythonlogo.png";
import django from "../assets/django.png";
import bootstrap from "../assets/bootstrap.png";
import github from "../assets/github.png";
import tailwind from "../assets/tailwind.png";

const Skills = () => {
  const capabilityGroups = [
    {
      title: "AI Engineering",
      eyebrow: "Current Focus",
      items: [
        "AI Agents",
        "Agentic Workflows",
        "LLM Integrations",
        "Prompt Engineering",
        "Developer Productivity",
        "Multi-Agent Systems",
      ],
    },
    {
      title: "Backend",
      eyebrow: "Systems",
      items: [
        "FastAPI",
        "Flask",
        "Python",
        "PostgreSQL",
        "SQLAlchemy",
        "REST APIs",
        "WebSockets",
        "Authentication",
        "Recommendation Systems",
      ],
    },
    {
      title: "Frontend",
      eyebrow: "Interfaces",
      items: ["React", "TypeScript", "Tailwind CSS", "Material UI", "PWAs"],
    },
    {
      title: "Cloud",
      eyebrow: "Infrastructure",
      items: [
        "AWS",
        "EC2",
        "S3",
        "CloudFront",
        "Elastic Beanstalk",
        "Route53",
        "Docker",
      ],
    },
  ];

  const techs = [
    { id: 1, src: pythonlogo, title: "Python" },
    { id: 2, src: django, title: "Django" },
    { id: 3, src: reactImage, title: "React" },
    { id: 4, src: tailwind, title: "Tailwind" },
    { id: 5, src: javascript, title: "JavaScript" },
    { id: 6, src: html, title: "HTML" },
    { id: 7, src: css, title: "CSS" },
    { id: 8, src: bootstrap, title: "Bootstrap" },
    { id: 9, src: github, title: "GitHub" },
  ];

  return (
    <section
      name="skills"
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
            Current Focus
          </p>
          <h2 className="inline text-4xl font-black text-white sm:text-5xl">
            Skills across the full stack.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            I work across AI engineering, backend systems, frontend experiences,
            and cloud infrastructure to build products with real operational
            depth.
          </p>
          <div className="mt-4 h-1 w-28 bg-gradient-to-r from-spiderRed to-webCyan" />
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {capabilityGroups.map(({ title, eyebrow, items }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.62,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/30 transition duration-300 hover:-translate-y-1 hover:border-webCyan/40 hover:bg-white/[0.055]"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-spiderRed via-webCyan to-transparent opacity-70" />
              <div className="absolute right-4 top-4 h-16 w-16 rounded-full bg-webCyan/10 blur-2xl transition duration-300 group-hover:bg-spiderRed/20" />

              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-spiderRed">
                {eyebrow}
              </p>
              <h3 className="mt-3 text-2xl font-bold text-white">{title}</h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-spiderDark/70 px-3 py-2 text-sm font-medium text-gray-200 transition duration-300 group-hover:border-white/20"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-4 pt-2 text-center sm:grid-cols-3 lg:grid-cols-9"
        >
          {techs.map(({ id, src, title }) => (
            <div
              key={id}
              className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-4 shadow-[0_0_22px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-webCyan/40 hover:shadow-[0_0_28px_rgba(0,240,255,0.12)]"
            >
              <img src={src} alt={title} className="mx-auto h-12 w-12 object-contain" />
              <p className="mt-3 text-sm font-semibold text-gray-200">{title}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
