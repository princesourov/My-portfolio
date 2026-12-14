import { FiArrowDownRight, FiMapPin } from "react-icons/fi";
import { SiKotlin, SiAndroidstudio, SiFirebase, SiGit, SiFigma, SiReact } from "react-icons/si";
import { Resume, Socials } from "./Common";
import Portrait from "./Portrait";

const tools = [
  [SiKotlin, "Kotlin"],
  [SiAndroidstudio, "Android Studio"],
  [SiFirebase, "Firebase"],
  [SiReact, "React"],
  [SiGit, "Git"],
  [SiFigma, "Figma"],
];

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="name">
      <div className="wrap hero-inner">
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
          <h1 id="name">
            Iqbal Hossain
            <br />
            <span>
              Sourov<span className="period">.</span>
            </span>
          </h1>
        </div>
        <Portrait />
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
          <Socials />
        </div>
      </div>
      <div className="stack-band">
        <div className="wrap stack" aria-label="Core tools">
          {tools.map(([Icon, title]) => (
            <span key={title}>
              <Icon aria-hidden />
              {title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
