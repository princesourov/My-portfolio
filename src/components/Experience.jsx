import { journey } from "../data/data";

export default function Experience() {
  return (
    <section className="section wrap background" id="experience" aria-labelledby="experience-heading">
      <div>
        <div className="eyebrow">Background</div>
        <h2 id="experience-heading">
          Experience
          <br /> & education<span>.</span>
        </h2>
      </div>
      <ol className="timeline">
        {journey.map(({ type, title, place, body, logo, url }, index) => (
          <li
            key={type}
            id={type === "University" ? "education" : undefined}
            style={{ "--step": index }}
          >
            <a
              className="timeline-mark"
              href={url}
              aria-label={type === "Development" ? "View my projects" : place + " website"}
            >
              <span className={"mark-face mark-" + type.toLowerCase()}>
                <img
                  src={logo}
                  alt={type === "Development" ? "" : place + " logo"}
                  width="72"
                  height="72"
                  loading="lazy"
                />
              </span>
            </a>
            <div className="timeline-copy">
              <small>{type}</small>
              <h3>{title}</h3>
              <strong>{place}</strong>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
