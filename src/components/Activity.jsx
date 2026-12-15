import { useEffect, useState, useRef } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import snapshot from "../data/github.json";
import { github } from "../data/data";
import { useSite } from "../site";

function Count({ value, animate }) {
  const [count, set] = useState(value);
  useEffect(() => {
    if (!animate) {
      set(value);
      return;
    }
    let frame,
      start = performance.now();
    function tick(now) {
      const p = Math.min(1, Math.max(0, (now - start) / 900));
      set(Math.round(value * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, animate]);
  return <b>{count}</b>;
}

export default function Activity({ motion }) {
  const { bn, t } = useSite();
  const [data, update] = useState(snapshot),
    [hover, point] = useState(null),
    [seen, enter] = useState(false);
  const zone = useRef(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/github", { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (
          Array.isArray(d?.counts) &&
          d.counts.length >= 365 &&
          d.counts.length <= 371 &&
          d.start >= snapshot.start &&
          Number.isInteger(d.stars) &&
          Number.isInteger(d.repos)
        )
          update(d);
      })
      .catch(() => {});
    if (!window.IntersectionObserver) {
      enter(true);
      return () => controller.abort();
    }
    const io = new IntersectionObserver(([v]) => {
      if (v.isIntersecting) {
        enter(true);
        io.disconnect();
      }
    });
    io.observe(zone.current);
    return () => {
      io.disconnect();
      controller.abort();
    };
  }, []);
  const days = data.counts;
  const date = (i) =>
    new Date(Date.parse(data.start) + i * 86400000).toLocaleDateString(bn ? "bn-BD" : "en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  const stats = [
    [days.reduce((s, x) => s + x, 0), t("Contributions", "কন্ট্রিবিউশন")],
    [data.repos, t("Public repositories", "পাবলিক রিপোজিটরি")],
    [data.stars, t("Stars earned", "গিটহাব স্টার")],
  ];
  const visibleDay = Math.min(hover ?? days.length - 1, days.length - 1);
  const weeks = Math.ceil(days.length / 7);
  return (
    <section className="section wrap activity" id="activity" ref={zone} aria-labelledby="git-title">
      <div className="git-title">
        <div>
          <div className="eyebrow">{t("On GitHub", "গিটহাবে")}</div>
          <h2 id="git-title">
            {t("Code activity", "কাজের হিসাব")}
            <span>.</span>
          </h2>
        </div>
        <a className="button secondary" target="_blank" rel="noreferrer" href={github}>
          <FiGithub /> @princesourov <FiArrowUpRight />
        </a>
      </div>
      <div className="stats">
        {stats.map(([value, label]) => (
          <div key={label}>
            <Count value={value} animate={seen && motion.enabled} />
            {label}
          </div>
        ))}
      </div>
      <div className="calendar">
        <div className="graph-header">
          <span>
            {date(0)} – {date(days.length - 1)}
          </span>
          <span className="key">
            {t("Less", "কম")}
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} data-level={i} />
            ))}
            {t("More", "বেশি")}
          </span>
        </div>
        <div
          role="group"
          aria-label={t("GitHub contributions by day", "দিন অনুযায়ী গিটহাব কন্ট্রিবিউশন")}
          className={"graph" + (seen ? " drawing" : "")}
          style={{ "--weeks": weeks }}
        >
          {days.map((n, i) => (
            <i
              key={i}
              data-level={n > 6 ? 4 : n > 3 ? 3 : n > 1 ? 2 : n > 0 ? 1 : 0}
              data-selected={i === visibleDay}
              onPointerEnter={() => point(i)}
              onClick={() => point(i)}
              style={{ "--col": Math.floor(i / 7) }}
            />
          ))}
        </div>
        <div className="day-control">
          <span>
            {date(visibleDay)} · {days[visibleDay]}{" "}
            {t(days[visibleDay] === 1 ? "contribution" : "contributions", "কন্ট্রিবিউশন")}
          </span>
          <input
            type="range"
            min="0"
            max={days.length - 1}
            value={visibleDay}
            aria-label={t("Inspect a day", "দিন বেছে দেখো")}
            aria-valuetext={date(visibleDay) + " · " + days[visibleDay]}
            onChange={(e) => point(Number(e.target.value))}
          />
        </div>
      </div>
    </section>
  );
}
