import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { BsFillPersonLinesFill } from "react-icons/bs";
import MagneticButton from "./MagneticButton";

const links = [
  {
    id: 1,
    label: "LinkedIn",
    icon: <FaLinkedin size={20} />,
    href: "https://linkedin.com/in/numannayeem/",
  },
  {
    id: 2,
    label: "GitHub",
    icon: <FaGithub size={20} />,
    href: "https://github.com/numaan0",
  },
  {
    id: 3,
    label: "Mail",
    icon: <HiOutlineMail size={20} />,
    href: "mailto:numannayeem07@gmail.com",
  },
  {
    id: 4,
    label: "Resume",
    icon: <BsFillPersonLinesFill size={20} />,
    href: "/Numan_Nayeem_Resume.pdf",
    download: true,
  },
];

const SocialLinks = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
    >
      {links.map(({ id, label, icon, href, download }) => (
        <MagneticButton
          key={id}
          as="a"
          strength={0.5}
          href={href}
          download={download}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="group relative flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-spiderDark/70 text-gray-300 shadow-[0_0_18px_rgba(0,0,0,0.4)] backdrop-blur-xl transition duration-300 hover:border-webCyan/50 hover:text-webCyan hover:shadow-[0_0_22px_rgba(0,240,255,0.22)]"
        >
          {icon}
          <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-md border border-white/10 bg-spiderDark/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white opacity-0 shadow-lg backdrop-blur-xl transition duration-300 group-hover:opacity-100">
            {label}
          </span>
        </MagneticButton>
      ))}
      <div className="mx-auto mt-1 h-16 w-px bg-gradient-to-b from-spiderRed via-webCyan to-transparent opacity-70" />
    </motion.div>
  );
};

export default SocialLinks;
