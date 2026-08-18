import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import { achievements } from "../data/data.js";
import { Reveal, SectionHeading } from "./Common.jsx";

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="06 — Achievements" title="Milestones along the way" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {achievements.map((a, i) => (
            <Reveal key={a} delay={i * 0.07}>
              <motion.div
                whileHover={{ x: 6 }}
                className="glass flex items-center gap-4 rounded-2xl p-5 shadow-card"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-cyan">
                  <FiAward size={18} />
                </div>
                <p className="text-sm text-ink">{a}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
