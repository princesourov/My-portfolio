import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../data/data.js";
import { Reveal, SectionHeading, Badge } from "./Common.jsx";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="03 — Projects" title="Things I've built" />

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="glass group flex h-full flex-col overflow-hidden rounded-2xl shadow-card"
              >
                {/* image placeholder */}
                <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-surface-2 to-surface">
                  <div className="absolute inset-0 bg-grad-primary opacity-0 transition-opacity duration-500 group-hover:opacity-15" />
                  <span className="font-display text-3xl font-semibold text-faint transition-colors duration-500 group-hover:text-ink">
                    {p.title
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>

                  {p.features && (
                    <ul className="mt-3 space-y-1">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-faint">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-cyan/50 hover:text-cyan"
                    >
                      <FiGithub size={14} /> GitHub
                    </a>
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-grad-primary hover:text-base"
                    >
                      <FiExternalLink size={14} /> Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
