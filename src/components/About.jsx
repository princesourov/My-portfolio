import { motion } from "framer-motion";
import { about, profile } from "../data/data.js";
import { Reveal, SectionHeading } from "./Common.jsx";

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="01 — About" title="Get to know me" />

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.85fr,1.15fr]">
          
          {/* Profile Image */}
          <Reveal delay={0.05}>
            <div className="relative mx-auto w-full max-w-sm">
              
              {/* Glow */}
              <div className="absolute -inset-4 rounded-[2rem] bg-grad-primary opacity-20 blur-2xl" />

              {/* Image Card */}
              <div className="glass relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-card">
                <img
                  src="/profile.jpg"
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
              </div>

            </div>
          </Reveal>

          {/* About Content */}
          <div>
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {about.paragraph}
              </p>
            </Reveal>

            {/* Details */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-2">
              {about.details.map((d, i) => (
                <Reveal key={d.label} delay={0.15 + i * 0.05}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="glass rounded-xl px-4 py-3 shadow-card"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-faint">
                      {d.label}
                    </p>

                    <p className="mt-1 text-sm font-medium text-ink">
                      {d.value}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}