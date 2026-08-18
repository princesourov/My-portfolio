import { useRef } from "react";
import { motion } from "framer-motion";

/* Fade-up-on-scroll wrapper, staggers children via `delay` */
export function Reveal({ children, delay = 0, y = 28, className = "", once = true }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Numbered / labeled section heading */
export function SectionHeading({ eyebrow, title, align = "center" }) {
  return (
    <Reveal className={`mb-14 flex flex-col ${align === "center" ? "items-center text-center" : "items-start text-left"}`}>
      <span className="mb-3 font-mono text-xs tracking-[0.3em] text-cyan">{eyebrow}</span>
      <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
      <div className="mt-4 h-[3px] w-14 rounded-full bg-grad-primary" />
    </Reveal>
  );
}

/* Button with a subtle magnetic pull toward the cursor */
export function MagneticButton({ as = "a", className = "", children, strength = 18, ...props }) {
  const ref = useRef(null);
  const Tag = motion[as] || motion.a;

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${(x / rect.width) * strength}px, ${(y / rect.height) * strength}px)`;
  };
  const handleLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0px,0px)";
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

/* Small tech-stack badge, monospace to read as "code" */
export function Badge({ children }) {
  return (
    <span className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}
