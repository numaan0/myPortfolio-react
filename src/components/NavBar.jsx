import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-scroll";
import MagneticButton from "./MagneticButton";

const NavBar = () => {
  const [nav, setNav] = useState(false);
  const links = [
    {
      id: 1,
      link: "home",
    },
    {
      id: 2,
      link: "about",
    },
    {
      id: 3,
      link: "portfolio",
    },
    {
      id: 4,
      link: "skills",
    },
    {
      id: 5,
      link: "contact",
    },
  ];

  const closeMenu = () => setNav(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-spiderDark/80 text-white shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-screen-xl items-center justify-between px-5 lg:px-8">
        <MagneticButton
          as={Link}
          to="home"
          smooth
          duration={500}
          strength={0.3}
          className="group inline-block cursor-pointer"
          aria-label="Scroll to home"
        >
          <h1 className="ml-1 text-5xl font-signature text-white drop-shadow-[0_0_18px_rgba(225,29,46,0.28)]">
            Numan
          </h1>
          <span className="block h-px w-full origin-left scale-x-0 bg-gradient-to-r from-spiderRed to-webCyan transition duration-300 group-hover:scale-x-100" />
        </MagneticButton>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map(({ id, link }) => (
            <li key={id}>
              <Link
                to={link}
                smooth
                duration={500}
                offset={-80}
                spy
                activeClass="nav-link-active"
                className="group relative cursor-pointer px-4 py-3 text-sm font-semibold capitalize text-gray-300 transition duration-300 hover:text-white focus:outline-none"
              >
                <span className="relative z-10">{link}</span>
                <span className="nav-link-underline absolute inset-x-3 bottom-2 h-px origin-left scale-x-0 bg-webCyan transition duration-300 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setNav((current) => !current)}
          className="z-50 flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/5 text-gray-200 transition duration-300 hover:border-webCyan/60 hover:text-white focus:outline-none focus:ring-2 focus:ring-webCyan md:hidden"
          aria-label={nav ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={nav}
        >
          {nav ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {nav && (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-20 w-full border-b border-white/10 bg-spiderDark/95 px-5 py-8 shadow-2xl shadow-black/50 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-3">
              {links.map(({ id, link }) => (
                <li key={id}>
                  <Link
                    onClick={closeMenu}
                    to={link}
                    smooth
                    duration={500}
                    offset={-80}
                    className="flex cursor-pointer items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-4 py-4 text-lg font-semibold capitalize text-gray-200 transition duration-300 hover:border-webCyan/50 hover:bg-white/[0.06] hover:text-white"
                  >
                    {link}
                    <span className="h-px w-10 bg-gradient-to-r from-spiderRed to-webCyan" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NavBar;
