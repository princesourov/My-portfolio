import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiFacebook, FiMail, FiArrowUp } from "react-icons/fi";
import { profile } from "../data/data.js";

const socialLinks = [
  { Icon: FiGithub, key: "github", label: "GitHub" },
  { Icon: FiLinkedin, key: "linkedin", label: "LinkedIn" },
  { Icon: FiFacebook, key: "facebook", label: "Facebook" },
  { Icon: FiMail, key: "email", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-grad-primary font-display text-xs font-bold text-base">
            IH
          </span>
          <p className="text-xs text-faint">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map(({ Icon, key, label }) => (
            <a
              key={key}
              href={profile.socials[key]}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-faint transition-colors hover:text-ink"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          whileHover={{ y: -3 }}
          aria-label="Back to top"
          className="grid h-10 w-10 place-items-center rounded-full glass text-ink shadow-card"
        >
          <FiArrowUp size={16} />
        </motion.button>
      </div>
    </footer>
  );
}
