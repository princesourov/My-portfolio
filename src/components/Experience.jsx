import { motion } from "framer-motion";
import { experience } from "../data/data.js";
import { Reveal, SectionHeading } from "./Common.jsx";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="04 — Experience" title="Where I've spent my time" />

        <div className="relative ml-3 border-l border-line pl-10">
          {experience.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.1} className="relative mb-12 last:mb-0">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.15, type: "spring", stiffness: 300 }}
                className="absolute -left-[3.15rem] top-1 grid h-6 w-6 place-items-center rounded-full bg-grad-primary shadow-glow"
              >
                <span className="h-2 w-2 rounded-full bg-base" />
              </motion.span>

              <div className="glass rounded-2xl p-6 shadow-card">
                <span className="font-mono text-xs text-cyan">{e.period}</span>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink">{e.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{e.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
