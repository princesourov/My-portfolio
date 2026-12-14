import { useLayoutEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiGithub, FiPlus, FiArrowDown, FiX, FiRotateCcw } from "react-icons/fi";
import { projects, moreWork, github } from "../data/data";
import { useEntrances, followPointer, resetPointer } from "../motion";
import Device from "./Device";
import "./projects.css";

function palette(project) {
  return { "--paper": project.accent, "--ink": project.ink };
}

function ProjectDialog({ project, onClose }) {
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
          <p className="tech">{project.tech.join("  ·  ")}</p>
          <div className="case-actions">
            <button className="button secondary try-demo" onClick={showPreview}>
              Try demo <FiArrowDown aria-hidden />
            </button>
            <a
              className="button primary"
              href={github + "/" + project.repo}
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub aria-hidden /> View source <FiArrowUpRight aria-hidden />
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
            <b>Interactive preview</b>
            <button onClick={() => setRevision(revision + 1)}>
              <FiRotateCcw aria-hidden />
              Reset
            </button>
          </div>
          <p>{project.tryIt}</p>
          <Device key={revision} id={project.id} interactive />
          <small>Interface concept · Sample data only</small>
        </div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [current, setCurrent] = useState(null);
  const grid = useRef(null);
  useEntrances(grid, ".project", filter);
  const filtered = projects.filter((p) => filter === "All" || p.platform === filter);
  return (
    <section id="projects" className="section wrap work">
      <div className="work-header">
        <div>
          <div className="eyebrow">Portfolio</div>
          <h2>
            Selected work<span>.</span>
          </h2>
          <p>Open a project to try a demo or explore the code.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {["All", "Android", "Web"].map((label) => (
            <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="projects" ref={grid}>
        {filtered.map((project) => (
          <article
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
                  aria-label={"Explore " + project.title}
                  aria-haspopup="dialog"
                  onClick={() => setCurrent(project)}
                >
                  {project.title}
                  <span>
                    <FiArrowUpRight aria-hidden />
                  </span>
                </button>
              </h3>
            </div>
            <p>{project.summary}</p>
            <div className="project-tech">
              {project.tech.slice(0, 3).map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
      {filter !== "Web" && (
        <details className="archive">
          <summary>
            More Android projects <FiPlus aria-hidden />
          </summary>
          <div>
            {moreWork.map(([title, text, tools]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
                <span>{tools}</span>
              </article>
            ))}
          </div>
        </details>
      )}
      {current && <ProjectDialog project={current} onClose={() => setCurrent(null)} />}
    </section>
  );
}
