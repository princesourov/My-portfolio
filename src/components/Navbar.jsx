import { useSite } from "../site";
import { flushSync } from "react-dom";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { FiArrowUpRight, FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import { Brand } from "./Common";

export default function Navbar() {
  const { bn, t, page, section, other } = useSite();
  const links = {
    hero: t("Home", "হোম"),
    projects: t("Projects", "প্রজেক্ট"),
    showcase: t("Showcase", "স্ক্রিনশট"),
    services: t("Services", "সেবা"),
    about: t("About", "পরিচিতি"),
    skills: t("Skills", "দক্ষতা"),
    activity: t("GitHub", "গিটহাব"),
    experience: t("Experience", "অভিজ্ঞতা"),
    notes: t("Blog", "ব্লগ"),
  };

  const [theme, setTheme] = useState(null);
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useLayoutEffect(() => {
    if (!theme) {
      setTheme(document.documentElement.dataset.theme || "dark");
      return;
    }
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content =
      theme === "dark" ? "#101112" : "#fafbf6";
    try {
      localStorage.setItem("sourov-theme", theme);
    } catch {
      /* Storage is optional. */
    }
  }, [theme]);

  useEffect(() => {
    if (page !== "/") {
      setActive(page.startsWith("/notes/") ? "notes" : "projects");
      return;
    }
    const sections = [...Object.keys(links), "contact"].map((id) => document.getElementById(id));
    const update = () => {
      const visible = sections.filter(
        (section) => section.getBoundingClientRect().top <= innerHeight * 0.34,
      );
      const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      setActive(end ? "contact" : visible.at(-1)?.id || "hero");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const outside = (event) => {
      if (!event.target.closest("header")) setOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  const dark = theme !== "light";
  function swapTheme(event) {
    const root = document.documentElement;
    const change = () => setTheme(dark ? "light" : "dark");
    if (!document.startViewTransition || root.dataset.motion !== "on") {
      change();
      return;
    }
    const icon = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--switch-x", icon.left + icon.width / 2 + "px");
    root.style.setProperty("--switch-y", icon.top + icon.height / 2 + "px");
    const transition = document.startViewTransition(() => flushSync(change));
    transition.ready.catch(() => {}); // An interrupted wipe still applies the chosen theme.
  }
  return (
    <header
      onClick={(event) => {
        if (event.target.closest("a")) setOpen(false);
      }}
    >
      <div className="wrap nav-wrap">
        <Brand />
        <button
          className="icon-button menu"
          ref={toggleRef}
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav aria-label="Main" id="navigation" className={open ? "open" : ""}>
          {Object.entries(links).map(([id, label]) => (
            <a
              key={id}
              href={section(id)}
              className={"jump-" + id}
              aria-current={id === active ? "location" : undefined}
            >
              {label}
            </a>
          ))}
          <a className="jump-contact" href={section("contact")}>
            {t("Contact", "যোগাযোগ")}
          </a>
        </nav>
        <div className="nav-tools">
          <a
            href={other + (page === "/" && active !== "hero" ? "#" + active : "")}
            className="language"
            lang={bn ? "en" : "bn"}
            aria-label={t("বাংলায় দেখুন", "EN · View in English")}
          >
            {bn ? "EN" : "বাংলা"}
          </a>
          <button
            className="icon-button"
            aria-label={dark ? "Use light theme" : "Use dark theme"}
            onClick={swapTheme}
          >
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          <a href={section("contact")} className="button secondary talk">
            {t("Let’s talk", "যোগাযোগ")} <FiArrowUpRight aria-hidden />
          </a>
        </div>
      </div>
    </header>
  );
}
