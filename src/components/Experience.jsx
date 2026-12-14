import { journey } from "../data/data";

export default function Experience() {
  return (
    <section className="section wrap background" id="experience">
      <div>
        <div className="eyebrow">Background</div>
        <h2>
          Experience
          <br /> & education<span>.</span>
        </h2>
      </div>
      <ol className="timeline">
        {journey.map(([type, title, place, body], index) => (
          <li key={title} id={index === 2 ? "education" : undefined}>
            <small>{type}</small>
            <h3>{title}</h3>
            <strong>{place}</strong>
            <p>{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
