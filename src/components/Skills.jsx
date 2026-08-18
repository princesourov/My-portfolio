import { motion } from "framer-motion";
import { skillGroups } from "../data/data.js";
import { Reveal, SectionHeading } from "./Common.jsx";

function SkillBar({ name, level, delay }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-ink">{name}</span>
        <span className="font-mono text-xs text-faint">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          className="h-full rounded-full bg-grad-primary"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="02 — Skills" title="What I work with" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="glass h-full rounded-2xl p-7 shadow-card"
              >
                <h3 className="mb-6 font-display text-lg font-semibold text-ink">
                  {group.title}
                </h3>
                <div className="space-y-5">
                  {group.items.map((item, i) => (
                    <SkillBar key={item.name} {...item} delay={i * 0.06} />
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
