import { useSite } from "../site";
import { useLayoutEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiGithub, FiPlus, FiArrowDown, FiX, FiRotateCcw } from "react-icons/fi";
import { moreWork, github } from "../data/data";
import { useEntrances, followPointer, resetPointer } from "../motion";
import Device from "./Device";
import { SkillIcon } from "./SkillIcons";
import "./projects.css";

const technologies = {
  Kotlin: ["kotlin", "#bd76ff"],
  Room: ["room", "#58db9f"],
  ViewModel: ["view", "#58c5f4"],
  XML: ["xml", "#6bce9a"],
  Firebase: ["firebase", "#ffad20"],
  Hilt: ["hilt", "#ff9344"],
  RecyclerView: ["recycler", "#ad8bff"],
  MVVM: ["mvvm", "#46dbaf"],
  React: ["react", "#61dafb"],
  Vite: ["vite", "#a28aff"],
  JavaScript: ["javascript", "#f4d83c"],
  HTML5: ["html5", "#e34f26"],
  CSS3: ["css3", "#1572b6"],
  Glide: ["glide", "#67df9b"],
  "REST API": ["api", "#63a2ff"],
};

export function TechBadges({ items }) {
  return (
    <div className="project-tech" role="list" aria-label="Technologies">
      {items.map((name, index) => {
        const [id, accent] = technologies[name] ?? ["api", "var(--lime)"];
        return (
          <span
            key={name}
            role="listitem"
            className="tech-badge"
            style={{ "--accent": accent, "--order": index }}
          >
            <SkillIcon id={id} />
            {name}
          </span>
        );
      })}
    </div>
  );
}

function palette(project) {
  return { "--paper": project.accent, "--ink": project.ink };
}

function ProjectDialog({ project, onClose }) {
  const { t, link } = useSite();
  const dialog = useRef(null);
  const preview = useRef(null);
  function showPreview() {
    preview.current.focus({ preventScroll: true });
    preview.current.scrollIntoView({ block: "start" });
  }
  function dismiss(event) {
    event.preventDefault();
    const node = dialog.current;
    if (document.documentElement.dataset.motion !== "on" || !node.animate) {
      onClose();
      return;
    }
    if (node.classList.contains("leaving")) return;
    node.classList.add("leaving");
    const exit = node.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(14px) scale(.965)" },
      ],
      { duration: 180, easing: "ease-in", fill: "forwards" },
    );
    exit.onfinish = onClose;
  }
  const [revision, setRevision] = useState(0);
  useLayoutEffect(() => {
    const node = dialog.current;
    node.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      node.close();
    };
  }, []);
  useEntrances(dialog, ".project-tech");

  return (
    <dialog
      ref={dialog}
      aria-labelledby="case-title"
      className="case"
      style={palette(project)}
      onCancel={dismiss}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss(e);
      }}
    >
      <div className="case-scroll">
        <button aria-label="Close project" className="icon-button dismiss" onClick={dismiss}>
          <FiX />
        </button>
        <div className="case-copy">
          <small>
            {project.platform} / {project.category}
          </small>
          <h2 id="case-title">
            {project.title}
            <span>.</span>
          </h2>
          <p>{project.description}</p>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <TechBadges items={project.tech} />
          <div className="case-actions">
            <a className="button secondary" href={link("/projects/" + project.id)}>
              {t("Case study", "কেস স্টাডি")} <FiArrowUpRight />
            </a>
            <button className="button secondary try-demo" onClick={showPreview}>
              {t("Try demo", "ডেমো দেখো")} <FiArrowDown aria-hidden />
            </button>
            {project.liveUrl && (
              <a className="button primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                {t("Live demo", "লাইভ ডেমো")} <FiArrowUpRight aria-hidden />
              </a>
            )}
            <a
              className={project.liveUrl ? "button secondary" : "button primary"}
              href={github + "/" + project.repo}
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub aria-hidden /> {t("View source", "সোর্স কোড")} <FiArrowUpRight aria-hidden />
            </a>
          </div>
        </div>
        <div
          className="playground"
          ref={preview}
          tabIndex={-1}
          role="group"
          aria-label="Interactive preview"
        >
          <div className="preview-head">
            <b>{t("Interactive preview", "ডেমো")}</b>
            <button onClick={() => setRevision(revision + 1)}>
              <FiRotateCcw aria-hidden />
              {t("Reset", "রিসেট")}
            </button>
          </div>
          <p>{project.tryIt}</p>
          <Device key={revision} id={project.id} interactive />
          <small>{t("Interface concept · Sample data only", "নমুনা ডেটা দিয়ে তৈরি প্রিভিউ")}</small>
        </div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const { work: projects, t, link, bn } = useSite();
  const [filter, setFilter] = useState("All");
  const [current, setCurrent] = useState(null);
  const section = useRef(null);
  useEntrances(section, ".project, .project-tech", filter);
  const filtered = projects.filter((p) => filter === "All" || p.platform === filter);
  return (
    <section ref={section} id="projects" className="section wrap work">
      <div className="work-header">
        <div>
          <div className="eyebrow">{t("Portfolio", "পোর্টফোলিও")}</div>
          <h2>
            {t("Selected work", "নির্বাচিত কাজ")}
            <span>.</span>
          </h2>
          <p>
            {t(
              "Open a project to try a demo or explore the code.",
              "ডেমো বা কোড দেখতে প্রজেক্ট খুলে দেখো।",
            )}{" "}
            <a className="screens-link" href="#showcase">
              {t("App gallery", "অ্যাপ গ্যালারি")} ↓
            </a>
          </p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {["All", "Android", "Web"].map((label) => (
            <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
              {label === "All" ? t("All", "সব") : label}
            </button>
          ))}
        </div>
      </div>
      <div className="projects">
        {filtered.map((project) => (
          <article
            id={project.id}
            key={filter + project.id}
            onPointerMove={followPointer}
            onPointerLeave={resetPointer}
            style={palette(project)}
            className={"project project-" + project.id}
          >
            <div className="studio" aria-hidden="true">
              <div className="print" />
              <span className="studio-name">{project.title}</span>
              <Device id={project.id} />
            </div>
            <div className="title-row">
              <h3>
                <button
                  aria-label={t("Explore " + project.title, project.title + " দেখো")}
                  aria-haspopup="dialog"
                  onClick={() => setCurrent(project)}
                >
                  {project.title}
                  <span>
                    <FiArrowUpRight aria-hidden />
                  </span>
                </button>
              </h3>
              <a
                className="project-source"
                href={github + "/" + project.repo}
                aria-label={project.title + " source code on GitHub"}
                title="View source on GitHub"
                rel="noreferrer"
                target="_blank"
              >
                <FiGithub aria-hidden />
              </a>
            </div>
            <p>{project.summary}</p>
            <TechBadges items={project.liveUrl ? project.tech : project.tech.slice(0, 3)} />
            <a
              href={link("/projects/" + project.id)}
              className="study-link text-link"
              aria-label={t("Read case study", "কেস স্টাডি পড়ো") + " · " + project.title}
            >
              {t("Read case study", "কেস স্টাডি পড়ো")} <FiArrowUpRight />
            </a>
            {project.liveUrl && (
              <a className="study-link text-link live-project-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                {t("Live demo", "লাইভ ডেমো")} <FiArrowUpRight aria-hidden />
              </a>
            )}
          </article>
        ))}
      </div>
      {filter !== "Web" && (
        <details className="archive">
          <summary>
            {t("More Android projects", "আরও অ্যান্ড্রয়েড প্রজেক্ট")} <FiPlus aria-hidden />
          </summary>
          <div>
            {moreWork.map(([title, text, tools], i) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>
                  {bn
                    ? [
                        "স্মৃতি আর বিশেষ তারিখ রাখার ফটো জার্নাল।",
                        "চার্ট ও ফিল্টারে ব্যক্তিগত খরচের হিসাব।",
                        "তাপমাত্রা, আর্দ্রতা ও সূর্যোদয়ের সময়সহ আবহাওয়ার পূর্বাভাস।",
                      ][i]
                    : text}
                </p>
                <TechBadges items={tools} />
              </article>
            ))}
          </div>
        </details>
      )}
      {current && <ProjectDialog project={current} onClose={() => setCurrent(null)} />}
    </section>
  );
}
