import { FiArrowDownRight, FiMapPin } from "react-icons/fi";
import { SiKotlin, SiAndroidstudio, SiFirebase, SiGit, SiFigma, SiReact } from "react-icons/si";
import { Resume, Socials } from "./Common";
import { followPointer, resetPointer } from "../motion";
import Portrait from "./Portrait";

const tools = [
  [SiKotlin, "Kotlin"],
  [SiAndroidstudio, "Android Studio"],
  [SiFirebase, "Firebase"],
  [SiReact, "React"],
  [SiGit, "Git"],
  [SiFigma, "Figma"],
];

export default function Hero({ motion }) {
  return (
    <section id="hero" className="hero" aria-labelledby="name">
      <div className="wrap hero-inner" onPointerMove={followPointer} onPointerLeave={resetPointer}>
        <div className="hero-intro">
          <div className="meta">
            <span className="availability">
              <i />
              Available for work
            </span>
            <span>
              <FiMapPin aria-hidden />
              Dhaka, Bangladesh
            </span>
          </div>
          <h1 id="name" aria-label="Iqbal Hossain Sourov">
            <span className="first-name">
              <span>Iqbal</span> <span>Hossain</span>
            </span>{" "}
            <br />
            <span className="last-name">
              Sourov<span className="period">.</span>
            </span>
          </h1>
        </div>
        <Portrait enabled={motion.enabled} />
        <div className="hero-detail">
          <p>
            <strong>Android Developer</strong> building Kotlin apps for everyday tasks, from tracking
            spending to managing shop orders.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">
              View projects <FiArrowDownRight aria-hidden />
            </a>
            <Resume />
          </div>
          <div className="hero-links">
            <Socials />
            <button
              className="motion-switch"
              role="switch"
              aria-label="Animations"
              aria-checked={motion.enabled}
              onClick={motion.toggle}
            >
              <span aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              Motion {motion.enabled ? "on" : "off"}
            </button>
          </div>
        </div>
      </div>
      <div className="stack-band">
        <div className="stack-window" role="group" aria-label="Core tools">
          {[0, 1].map((copy) => (
            <div className="wrap stack" key={copy} aria-hidden={copy === 1}>
              {tools.map(([Icon, title]) => (
                <span key={title}>
                  <Icon aria-hidden />
                  {title}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
