import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiGithub, FiCode, FiRotateCcw } from "react-icons/fi";
import { useSite } from "../site";
import { notes } from "../data/notes";
import { github } from "../data/data";
import { shots } from "../data/shots";
import { TechBadges } from "./Projects";
import Device from "./Device";

export default function Detail() {
  const { page, work, t, section, link } = useSite();
  const note = notes.find((n) => page === "/notes/" + n.slug);
  const project = work.find((p) => (note ? p.id === note.id : page === "/projects/" + p.id));
  const [reset, refresh] = useState(0);
  const images = shots.filter((s) => s.id === project.id);
  const next = work[(work.indexOf(project) + 1) % work.length];
  const related = notes.find((item) => project.id === item.id);
  return (
    <article
      className={"wrap detail section" + (note ? " reading" : "")}
      style={{ "--paper": project.accent, "--ink": project.ink }}
    >
      <a className="text-link back" href={section(note ? "notes" : project.id)}>
        <FiArrowLeft />
        {note ? t("All notes", "সব লেখা") : t("Selected work", "নির্বাচিত কাজ")}
      </a>
      <div className="eyebrow">{note ? note.topic : project.platform + " / " + project.category}</div>
      <h1>
        {note ? (
          t(...note.title)
        ) : (
          <>
            {project.title}
            <span>.</span>
          </>
        )}
      </h1>
      {note ? (
        <>
          <div className="byline">{t("By Iqbal Hossain Sourov", "লিখেছেন ইকবাল হোসাইন সৌরভ")}</div>
          <p className="lead">{t(...note.intro)}</p>
          {note.blocks.map(([title, body, code]) => (
            <section key={title[0]}>
              <h2>{t(...title)}</h2>
              <p>{t(...body)}</p>
              {code && (
                <pre>
                  <code>{code}</code>
                </pre>
              )}
            </section>
          ))}
          <a className="text-link" href={project.code}>
            <FiCode />
            {project.code.split("/").pop()}
          </a>
        </>
      ) : (
        <>
          <div className="study">
            <div className="story">
              <p className="lead">{project.description}</p>
              <TechBadges items={project.tech} />
              {project.liveUrl && (
                <>
                  <h2>{t("Features", "ফিচার")}</h2>
                  <ul className="live-project-features">
                    {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                </>
              )}
              <h2>{t("How it works", "কীভাবে কাজ করে")}</h2>
              <p>{project.approach}</p>
              <h2>{t("A closer look", "আরও একটু ভেতরে")}</h2>
              <p>{project.check}</p>
              <div className="actions">
                {project.liveUrl && (
                  <a className="button primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                    {t("Live demo", "লাইভ ডেমো")} <FiArrowRight />
                  </a>
                )}
                <a className={project.liveUrl ? "button secondary" : "button primary"} href={github + "/" + project.repo}>
                  <FiGithub />
                  {t("Repository", "রিপোজিটরি")}
                </a>
                <a href={project.code} className="text-link">
                  <FiCode />
                  {project.code.split("/").pop()}
                </a>
              </div>
              {related && (
                <a className="text-link related" href={link("/notes/" + related.slug)}>
                  {t(...related.title)} <FiArrowRight />
                </a>
              )}
            </div>
            <div className="playground">
              <div className="preview-head">
                <b>{t("Interactive preview", "ডেমো")}</b>
                <button onClick={() => refresh((x) => x + 1)}>
                  <FiRotateCcw /> {t("Reset", "রিসেট")}
                </button>
              </div>
              <p>{project.tryIt}</p>
              <Device interactive key={reset} id={project.id} />
              <small>{t("Interface concept · Sample data only", "নমুনা ডেটা দিয়ে তৈরি প্রিভিউ")}</small>
            </div>
          </div>
          {images.length > 0 && (
            <div className="gallery">
              {images.map((shot) => (
                <figure key={shot.file}>
                  <a href={"/showcase/" + shot.file + ".jpg"}>
                    <img
                      src={"/showcase/" + shot.file + ".jpg"}
                      alt={t(...shot.title)}
                      width="576"
                      height="1280"
                      loading="lazy"
                    />
                  </a>
                  <figcaption>{t(...shot.title)}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </>
      )}
      <div className="next">
        <a className="text-link" href={section("contact")}>
          {t("Get in touch", "যোগাযোগ")}
        </a>
        <a className="text-link" href={link("/projects/" + (note ? project.id : next.id))}>
          {note ? project.title : next.title}
          <FiArrowRight />
        </a>
      </div>
    </article>
  );
}
