import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { BsFillPersonLinesFill } from "react-icons/bs";
import MagneticButton from "./MagneticButton";

const quickLinks = [
  {
    id: 1,
    label: "Resume",
    icon: <BsFillPersonLinesFill size={20} />,
    href: "/Numan_Nayeem_Resume.pdf",
    download: true,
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
    label: "LinkedIn",
    icon: <FaLinkedin size={20} />,
    href: "https://linkedin.com/in/numannayeem/",
  },
];

const fields = [
  { name: "name", type: "text", placeholder: "Your name", component: "input" },
  { name: "email", type: "text", placeholder: "Your email", component: "input" },
  { name: "message", placeholder: "Your message", component: "textarea" },
];

const Contact = () => {
  const [focusedField, setFocusedField] = useState(null);

  return (
    <section
      name="contact"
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
            Get In Touch
          </p>
          <h2 className="inline text-4xl font-black text-white sm:text-5xl">
            Let's build something worth shipping.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Submit the form below and I'll get back to you as soon as possible.
          </p>
          <div className="mt-4 h-1 w-28 bg-gradient-to-r from-spiderRed to-webCyan" />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/40 sm:p-8"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-spiderRed via-webCyan to-transparent opacity-80" />

            <form
              action="https://getform.io/f/90e0aa06-c159-436f-8543-13d150228174"
              method="POST"
              className="flex flex-col gap-5"
            >
              {fields.map(({ name, type, placeholder, component }) => {
                const isFocused = focusedField === name;
                const sharedProps = {
                  name,
                  placeholder,
                  onFocus: () => setFocusedField(name),
                  onBlur: () => setFocusedField(null),
                  className:
                    "w-full rounded-md border bg-spiderDark/60 px-4 py-3 text-white placeholder:text-gray-500 transition duration-300 focus:outline-none " +
                    (isFocused
                      ? "border-webCyan/70 shadow-[0_0_24px_rgba(0,240,255,0.18)]"
                      : "border-white/10"),
                };

                return component === "textarea" ? (
                  <textarea key={name} rows="6" {...sharedProps} />
                ) : (
                  <input key={name} type={type} {...sharedProps} />
                );
              })}

              <MagneticButton
                as="button"
                type="submit"
                strength={0.4}
                className="group relative my-2 flex w-fit cursor-pointer items-center overflow-hidden rounded-md border border-webCyan/40 bg-spiderRed px-8 py-3 font-semibold text-white shadow-[0_0_28px_rgba(225,29,46,0.28)] transition duration-300 hover:border-webCyan hover:shadow-[0_0_34px_rgba(0,240,255,0.22)] focus:outline-none focus:ring-2 focus:ring-webCyan focus:ring-offset-2 focus:ring-offset-spiderDark"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-spiderRed via-spiderRed to-oscorpBlue opacity-95" />
                <span className="relative z-10">Send Message</span>
              </MagneticButton>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 rounded-lg border border-webCyan/20 bg-spiderDark/70 p-6 shadow-[0_0_40px_rgba(0,240,255,0.08)]"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-spiderRed">
              Direct Links
            </p>

            {quickLinks.map(({ id, label, icon, href, download }) => (
              <a
                key={id}
                href={href}
                download={download}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-gray-200 transition duration-300 hover:-translate-y-0.5 hover:border-webCyan/50 hover:bg-white/[0.06] hover:text-white"
              >
                {label}
                <span className="text-webCyan transition duration-300 group-hover:scale-110">
                  {icon}
                </span>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
