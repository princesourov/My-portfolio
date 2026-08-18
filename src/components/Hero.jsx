import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiFacebook,
  FiMail,
  FiArrowDown,
  FiDownload,
} from "react-icons/fi";
import { profile, orbitTech } from "../data/data.js";
import { MagneticButton } from "./Common.jsx";

function useTypingEffect(
  words,
  { typeSpeed = 55, deleteSpeed = 30, pause = 1400 } = {}
) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting
            ? current.slice(0, t.length - 1)
            : current.slice(0, t.length + 1)
        );
      }, deleting ? deleteSpeed : typeSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

const socialLinks = [
  { Icon: FiGithub, key: "github", label: "GitHub" },
  { Icon: FiLinkedin, key: "linkedin", label: "LinkedIn" },
  { Icon: FiFacebook, key: "facebook", label: "Facebook" },
  { Icon: FiMail, key: "email", label: "Email" },
];

export default function Hero() {
  const typed = useTypingEffect(profile.roles);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Animated gradient blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 grid-fade" />

        <motion.div
          className="absolute -top-24 left-[-10%] h-[420px] w-[420px] rounded-full bg-blue/25 blur-[110px] animate-blob"
          aria-hidden
        />

        <motion.div
          className="absolute bottom-[-10%] right-[-5%] h-[380px] w-[380px] rounded-full bg-violet/25 blur-[110px] animate-blob"
          style={{ animationDelay: "3s" }}
          aria-hidden
        />

        <motion.div
          className="absolute top-1/3 right-1/4 h-[260px] w-[260px] rounded-full bg-cyan/15 blur-[100px] animate-blob"
          style={{ animationDelay: "6s" }}
          aria-hidden
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.15fr,0.85fr]">

        {/* Text Column */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 font-mono text-xs text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_2px_rgba(34,211,238,0.6)]" />
            Open to internships & freelance work
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-6xl"
          >
            Hi, I'm{" "}
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 flex h-8 items-center font-mono text-base text-cyan sm:text-lg"
          >
            <span>{typed}</span>
            <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-cyan" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full bg-grad-primary px-6 py-3 text-sm font-medium text-base shadow-glow"
            >
              <FiDownload />
              Download Resume
            </MagneticButton>

            <MagneticButton
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink glass"
            >
              Contact Me
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-10 flex items-center gap-4"
          >
            {socialLinks.map(({ Icon, key, label }) => (
              <a
                key={key}
                href={profile.socials[key]}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-all hover:-translate-y-1 hover:text-ink hover:shadow-glow"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Image + Orbit Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center sm:h-[380px] sm:w-[380px]"
        >
          {/* Orbit Rings */}
          <div className="absolute inset-0 rounded-full border border-line" />
          <div className="absolute inset-8 rounded-full border border-line" />

          {/* Orbit Technologies */}
          {orbitTech.map((tech, i) => {
            const radius = 175;
            const reverse = i % 2 === 0;

            return (
              <div
                key={tech}
                className={`absolute left-1/2 top-1/2 h-0 w-0 ${
                  reverse ? "animate-orbit" : "animate-orbit-rev"
                }`}
                style={{
                  "--r": `${radius}px`,
                  animationDelay: `${i * -3}s`,
                }}
              >
                <span className="glass -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1 font-mono text-[10px] text-ink shadow-card">
                  {tech}
                </span>
              </div>
            );
          })}

          {/* Hero Profile Image */}
          <motion.div
            className="relative z-10 h-52 w-52 overflow-hidden rounded-full border-2 border-white/10 shadow-glow animate-float sm:h-64 sm:w-64"
            aria-label={`Profile photo of ${profile.name}`}
          >
            <img
              src="/hero.jpg"
              alt={profile.name}
              className="h-full w-full object-cover"
            />

            <div className="pointer-events-none absolute inset-0 rounded-full bg-grad-primary opacity-10" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <motion.button
        onClick={() =>
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        aria-label="Scroll to About section"
      >
        <FiArrowDown size={20} />
      </motion.button>
    </section>
  );
}