import { useSite } from "../site";
import { FiGithub, FiInstagram, FiLinkedin, FiFacebook, FiDownload } from "react-icons/fi";
import { socials } from "../data/data";

export function Brand() {
  const { section } = useSite();
  return (
    <a className="brand" href={section("hero")} aria-label="Sourov, back to top">
      <svg viewBox="0 0 40 34" fill="currentColor" aria-hidden="true">
        <path d="M14 1h26l-5.7 8.2H18l-2.4 3.5H36L22 33H0l5.7-8.2h12.2l2.5-3.6H0Z" />
      </svg>
      Sourov<span>.</span>
    </a>
  );
}

const networks = {
  GitHub: FiGithub,
  LinkedIn: FiLinkedin,
  Instagram: FiInstagram,
  Facebook: FiFacebook,
};
export function Socials() {
  return (
    <div className="socials">
      {Object.entries(networks).map(([name, Icon]) => (
        <a
          key={name}
          href={socials[name]}
          aria-label={name}
          title={name}
          target="_blank"
          rel="noreferrer"
        >
          <Icon aria-hidden />
        </a>
      ))}
    </div>
  );
}

export function Resume() {
  const { t } = useSite();
  return (
    <a className="button secondary" href="/resume.pdf" download="Iqbal-Hossain-Sourov-Resume.pdf">
      {t("Résumé", "সিভি")} <FiDownload aria-hidden />
    </a>
  );
}
