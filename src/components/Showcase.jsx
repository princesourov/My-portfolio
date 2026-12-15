import { useState, useEffect, useRef } from "react";
import { FiArrowUpRight, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { useSite } from "../site";
import { shots } from "../data/shots";
import { followPointer, resetPointer } from "../motion";

export function Phone({ shot }) {
  const { t } = useSite();
  return (
    <div className="phone-body">
      <img
        key={shot.file}
        src={"/showcase/" + shot.file + ".jpg"}
        width="576"
        height="1280"
        alt={t(...shot.title)}
        loading="lazy"
      />
    </div>
  );
}

export default function Showcase({ motion }) {
  const { work, t, link } = useSite();
  const [n, select] = useState(0);
  const stage = useRef(null),
    manual = useRef(false),
    touch = useRef(null);
  useEffect(() => {
    if (!motion.enabled) return;
    const node = stage.current;
    let frame = 0;
    function observe() {
      frame = 0;
      const { top, bottom, height } = node.getBoundingClientRect();
      if (top > innerHeight || bottom < 0) {
        manual.current = false;
        return;
      }
      if (manual.current) return;
      const progress = (innerHeight * 0.42 - top) / (height * 0.82);
      select(Math.max(0, Math.min(shots.length - 1, Math.floor(progress * shots.length))));
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(observe);
    }
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
    };
  }, [motion.enabled]);
  function choose(i) {
    manual.current = true;
    select((i + shots.length) % shots.length);
  }
  const shot = shots[n];
  const project = work.find((x) => x.id === shot.id);
  return (
    <section id="showcase" className="showcase section" aria-labelledby="show-title">
      <div className="wrap show-inner" ref={stage} style={{ "--tint": project.accent }}>
        <div className="show-intro">
          <div className="eyebrow">{t("Android screenshots", "অ্যান্ড্রয়েড স্ক্রিনশট")}</div>
          <h2 id="show-title">
            {t("Inside the apps", "অ্যাপের ভেতরে")}
            <span>.</span>
          </h2>
          <div className="show-tabs">
            {["blood", "tasks"].map((id) => (
              <button
                key={id}
                aria-pressed={id === shot.id}
                onClick={() => choose(shots.findIndex((s) => s.id === id))}
              >
                {work.find((x) => x.id === id).title}
              </button>
            ))}
          </div>
        </div>
        <div
          className="phone-set"
          onPointerMove={followPointer}
          onPointerLeave={resetPointer}
          onTouchStart={(e) => {
            touch.current = e.touches[0];
          }}
          onTouchEnd={(e) => {
            if (!touch.current) return;
            const dx = e.changedTouches[0].clientX - touch.current.clientX;
            const dy = e.changedTouches[0].clientY - touch.current.clientY;
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.5) choose(n + (dx < 0 ? 1 : -1));
            touch.current = null;
          }}
        >
          <div className="lens" aria-hidden="true" />
          <div className="crosses" aria-hidden="true">
            <i>+</i>
            <i>+</i>
            <i>+</i>
            <i>+</i>
          </div>
          <Phone shot={shot} />
        </div>
        <div className="show-detail">
          <div className="shot-controls">
            <button
              aria-label={t("Previous screen", "আগের স্ক্রিন")}
              className="icon-button secondary"
              onClick={() => choose(n - 1)}
            >
              <FiArrowLeft />
            </button>
            <div className="shot-steps">
              {shots.map((s, i) => (
                <button
                  key={s.file}
                  aria-label={t(...s.title)}
                  aria-pressed={n === i}
                  onClick={() => choose(i)}
                />
              ))}
            </div>
            <button
              aria-label={t("Next screen", "পরের স্ক্রিন")}
              className="icon-button secondary"
              onClick={() => choose(n + 1)}
            >
              <FiArrowRight />
            </button>
          </div>
          <div aria-live="polite" aria-atomic="true" className="show-caption">
            <h3>{t(...shot.title)}</h3>
            <p>{t(...shot.text)}</p>
          </div>
          <a className="text-link" href={link("/projects/" + shot.id)}>
            {project.title} · {t("Case study", "কেস স্টাডি")} <FiArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
