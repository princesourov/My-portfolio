import { useRef } from "react";
import { useEntrances, useMotion } from "./motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const main = useRef(null);
  const motion = useMotion();
  useEntrances(
    main,
    ".hero-inner, .stack-window, .work-header, .campus, .bio, .bio dl > div, .background > div, .timeline li, .contact .wrap",
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main" ref={main}>
        <Hero motion={motion} />
        <Projects />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
