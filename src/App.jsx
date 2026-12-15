import { useLayoutEffect, useRef } from "react";
import { useEntrances, useMotion } from "./motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import { SkillIcons } from "./components/SkillIcons";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const main = useRef(null);
  const motion = useMotion();
  useLayoutEffect(() => {
    // Direct links can arrive before React has rendered the sections.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEntrances(
    main,
    ".hero-inner, .stack-window, .work-header, .campus, .bio, .skills, .skill-group, .skill-group li, .background > div, .timeline li, .contact .wrap",
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SkillIcons />
      <Navbar />
      <main id="main" ref={main}>
        <Hero motion={motion} />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
