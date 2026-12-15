import { useLayoutEffect, useRef } from "react";
import { useEntrances, useMotion } from "./motion";
import { SiteProvider, siteFor } from "./site";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import { SkillIcons } from "./components/SkillIcons";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Showcase from "./components/Showcase";
import Activity from "./components/Activity";
import { Services, Notes } from "./components/More";
import Detail from "./components/Detail";

export default function App({ path = "/" }) {
  const site = siteFor(path);
  const main = useRef(null);
  const motion = useMotion();
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    const move = (e) => {
      if (e.pointerType !== "mouse" || document.documentElement.dataset.motion !== "on") return;
      const button = e.target.closest(".button");
      if (!button) return;
      const rect = button.getBoundingClientRect();
      button.style.setProperty("--mx", (e.clientX - rect.left - rect.width / 2) * 0.07 + "px");
      button.style.setProperty("--my", (e.clientY - rect.top - rect.height / 2) * 0.13 + "px");
    };
    const reset = (e) => {
      const button = e.target.closest(".button");
      if (button && !button.contains(e.relatedTarget)) {
        button.style.removeProperty("--mx");
        button.style.removeProperty("--my");
      }
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerout", reset);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", reset);
    };
  }, []);
  useEntrances(
    main,
    ".hero-inner, .stack-window, .work-header, .campus, .bio, .skills, .skill-group, .skill-group li, .background > div, .timeline li, .contact .wrap, .offerings a, .notes a, .show-inner, .detail .project-tech",
  );
  return (
    <SiteProvider value={site}>
      <a className="skip-link" href="#main">
        {site.t("Skip to content", "মূল অংশে যাও")}
      </a>
      <SkillIcons />
      <Navbar />
      <main id="main" ref={main}>
        {site.page === "/" ? (
          <>
            <Hero motion={motion} />
            <Projects />
            <Showcase motion={motion} />
            <Services />
            <About />
            <Skills />
            <Activity motion={motion} />
            <Experience />
            <Notes />
            <Contact />
          </>
        ) : (
          <Detail />
        )}
      </main>
      <Footer />
    </SiteProvider>
  );
}
