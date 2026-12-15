import { useState } from "react";
import { FiArrowDown, FiArrowRight } from "react-icons/fi";
import { Resume } from "./Common";

function LibraryPhotos() {
  const [reading, setReading] = useState(false);
  return (
    <div className="campus">
      <div className="photo-frame">
        <img
          src="/profile.jpg"
          alt="Sourov reading in the library"
          loading="lazy"
          width="1123"
          height="1600"
          aria-hidden={!reading}
        />
        <img
          className="library-portrait"
          src="/library-portrait.webp"
          alt="Iqbal Hossain Sourov in the library"
          loading="lazy"
          width="1024"
          height="1536"
          aria-hidden={reading}
        />
        <button
          className="photo-switch"
          type="button"
          onClick={() => setReading(!reading)}
          aria-label={reading ? "02 / 02 — Show library portrait" : "01 / 02 — Show reading photo"}
        >
          <span aria-hidden="true">
            {reading ? "02" : "01"} <span>/ 02</span> <FiArrowRight />
          </span>
        </button>
      </div>
      <svg className="scribble" viewBox="0 0 95 62" fill="none" aria-hidden>
        <path
          d="m29 11-23 23 23 17M64 9l24 18-20 23M55 3 39 58"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about-inner">
        <LibraryPhotos />
        <div className="bio">
          <div className="eyebrow">About me</div>
          <h2>
            Hi, I’m Sourov<span>.</span>
          </h2>
          <p>
            My name is Md. Iqbal Hossain. I build Android apps with Kotlin and study Computer Science and
            Engineering at BUBT in Dhaka, Bangladesh. At Kurigram Polytechnic Institute, I built KPI
            Blood Bond to help students find blood donors on campus.
          </p>
          <p>
            These days I’m working on the little details that make an app useful every day, like keeping
            a ledger accurate offline or making a shop’s next delivery easier to track.
          </p>
          <div className="actions">
            <a className="button primary" href="#skills">
              Explore skills <FiArrowDown aria-hidden />
            </a>
            <Resume />
          </div>
        </div>
      </div>
    </section>
  );
}
