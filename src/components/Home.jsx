import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { MdOutlineKeyboardArrowRight, MdOutlineKeyboardArrowDown } from "react-icons/md";
import { Link } from "react-scroll";
import HeroImage from "../assets/heroImage.png";
import MagneticButton from "./MagneticButton";
import HeroSkyline from "./HeroSkyline";
import SpiderHero from "./SpiderHero";

const Home = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 20 });

  const handleCardPointerMove = (event) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 18);
    rotateX.set(py * -18);
  };

  const handleCardPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const signals = [
    "AI Agents",
    "Full Stack",
    "Cloud",
    "Automation",
    "2x Hackathon Winner",
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.18,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      name="home"
      className="relative min-h-screen w-full overflow-hidden bg-spiderDark/90 text-white"
    >
      <div
        className="hero-web-grid absolute inset-0 opacity-40"
        aria-hidden="true"
      />
      <HeroSkyline />
      <SpiderHero />
      <motion.div
        className="hero-red-bloom absolute left-[-12rem] top-12 h-80 w-80 rounded-full blur-3xl"
        animate={shouldReduceMotion ? undefined : { x: [0, 24, 0], y: [0, -18, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="hero-blue-bloom absolute bottom-[-10rem] right-[-8rem] h-96 w-96 rounded-full blur-3xl"
        animate={shouldReduceMotion ? undefined : { x: [0, -22, 0], y: [0, 18, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        style={shouldReduceMotion ? undefined : { opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-screen-xl flex-col items-center justify-center gap-10 px-5 py-24 md:flex-row md:gap-14 lg:px-8"
      >
        <div className="flex flex-1 flex-col justify-center">
          <motion.p
            variants={item}
            className="mb-4 w-fit border-l-2 border-spiderRed bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-webCyan shadow-[0_0_24px_rgba(0,240,255,0.16)]"
          >
            Full Stack Engineer | AI Engineer
          </motion.p>

          <motion.h2
            variants={item}
            className="max-w-3xl text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl"
          >
            Numan Nayeem
          </motion.h2>

          <motion.p
            variants={item}
            className="max-w-2xl py-6 text-base leading-8 text-gray-300 sm:text-lg"
          >
            I build products end-to-end across frontend, backend, cloud
            infrastructure, AI integrations, and recommendation systems. My
            current focus is using AI agents and automation to dramatically
            improve developer productivity while building scalable software.
          </motion.p>

          <motion.div
            variants={item}
            className="mb-6 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-gray-200"
          >
            {signals.map((signal) => (
              <span
                key={signal}
                className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 shadow-[0_0_18px_rgba(0,0,0,0.35)]"
              >
                {signal}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as={Link}
              to="portfolio"
              smooth
              duration={500}
              strength={0.3}
              className="group relative my-2 flex w-fit cursor-pointer items-center overflow-hidden rounded-md border border-webCyan/40 bg-spiderRed px-6 py-3 font-semibold text-white shadow-[0_0_28px_rgba(225,29,46,0.28)] transition duration-300 hover:border-webCyan hover:shadow-[0_0_34px_rgba(0,240,255,0.22)] focus:outline-none focus:ring-2 focus:ring-webCyan focus:ring-offset-2 focus:ring-offset-spiderDark"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-spiderRed via-spiderRed to-oscorpBlue opacity-95" />
              <span className="relative z-10">Selected Work</span>
              <span className="relative z-10 ml-1 transition duration-300 group-hover:translate-x-1 group-hover:rotate-90">
                <MdOutlineKeyboardArrowRight size={25} />
              </span>
            </MagneticButton>

            <div className="hidden h-px w-20 bg-gradient-to-r from-webCyan/70 to-transparent sm:block" />
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="relative hidden flex-1 items-center justify-center p-3"
        >
          <motion.div
            className="absolute h-[18rem] w-[18rem] rounded-full border border-webCyan/20 shadow-[0_0_80px_rgba(0,240,255,0.18)] sm:h-[24rem] sm:w-[24rem]"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            aria-hidden="true"
          />
          <motion.div
            className="absolute h-[15rem] w-[15rem] rounded-full border border-spiderRed/25 sm:h-[21rem] sm:w-[21rem]"
            animate={shouldReduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            aria-hidden="true"
          />
          <motion.div
            whileHover={shouldReduceMotion ? undefined : { scale: 1.025 }}
            transition={{ type: "spring", stiffness: 180, damping: 18 }}
            style={
              shouldReduceMotion
                ? undefined
                : {
                    rotateX: springRotateX,
                    rotateY: springRotateY,
                    transformPerspective: 800,
                  }
            }
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            ref={cardRef}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/60 backdrop-blur"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-spiderRed/20 via-transparent to-webCyan/20" />
            <img
              src={HeroImage}
              alt="my profile"
              className="relative z-10 mx-auto w-72 rounded-xl object-cover sm:w-80 md:w-full"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        style={shouldReduceMotion ? undefined : { opacity: contentOpacity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <Link to="about" smooth duration={500} className="cursor-pointer" aria-label="Scroll to about section">
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1 text-gray-400 transition duration-300 hover:text-webCyan"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
            <MdOutlineKeyboardArrowDown size={22} />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
};

export default Home;
