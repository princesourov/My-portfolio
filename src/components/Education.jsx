import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";
import { education } from "../data/data.js";
import { Reveal, SectionHeading } from "./Common.jsx";

export default function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="05 — Education" title="Academic background" />

        {education.map((ed) => (
          <Reveal key={ed.school}>
            <motion.div
              whileHover={{ y: -4 }}
              className="glass relative overflow-hidden rounded-2xl p-8 shadow-card"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue/20 blur-3xl" />
              <div className="flex items-start gap-5">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-grad-primary shadow-glow">
                  <FiBookOpen size={24} className="text-base" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">{ed.school}</h3>
                  <p className="mt-2 text-sm text-cyan">{ed.degree}</p>
                  <p className="mt-3 font-mono text-xs text-faint">{ed.meta}</p>
                </div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
