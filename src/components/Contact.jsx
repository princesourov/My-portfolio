import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin, FiFacebook, FiSend, FiCheck } from "react-icons/fi";
import { profile } from "../data/data.js";
import { Reveal, SectionHeading, MagneticButton } from "./Common.jsx";

const cards = [
  { Icon: FiMail, label: "Email", value: profile.email, href: profile.socials.email },
  { Icon: FiGithub, label: "GitHub", value: "@princesourov", href: profile.socials.github },
  { Icon: FiLinkedin, label: "LinkedIn", value: "iqbal-hossain-sourov", href: profile.socials.linkedin },
  { Icon: FiFacebook, label: "Facebook", value: "AIHS.PrinceM", href: profile.socials.facebook },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="07 — Contact" title="Let's build something great" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr,1.2fr]">
          <Reveal delay={0.05}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {cards.map(({ Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -4 }}
                  className="glass flex items-center gap-4 rounded-2xl p-5 shadow-card"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-grad-primary text-base">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-faint">
                      {label}
                    </p>
                    <p className="text-sm text-ink">{value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-7 shadow-card sm:p-9">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label className="mb-2 block font-mono text-xs text-faint" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-faint outline-none transition-colors focus:border-cyan/60"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label className="mb-2 block font-mono text-xs text-faint" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-faint outline-none transition-colors focus:border-cyan/60"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-2 block font-mono text-xs text-faint" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="w-full resize-none rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-faint outline-none transition-colors focus:border-cyan/60"
                  />
                </div>
              </div>

              <MagneticButton
                as="button"
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-grad-primary px-6 py-3.5 text-sm font-medium text-base shadow-glow sm:w-auto"
              >
                {sent ? (
                  <>
                    <FiCheck /> Sent — thank you!
                  </>
                ) : (
                  <>
                    <FiSend /> Send Message
                  </>
                )}
              </MagneticButton>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
