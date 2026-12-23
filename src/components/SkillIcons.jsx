import Kotlin from "devicons-react/icons/KotlinOriginal";
import Java from "devicons-react/icons/JavaOriginal";
import Javascript from "devicons-react/icons/JavascriptOriginal";
import Cpp from "devicons-react/icons/CplusplusOriginal";
import Python from "devicons-react/icons/PythonOriginal";
import Xml from "devicons-react/icons/XmlOriginal";
import Firebase from "devicons-react/icons/FirebaseOriginal";
import ReactLogo from "devicons-react/icons/ReactOriginal";
import Vite from "devicons-react/icons/VitejsOriginal";
import Html5 from "devicons-react/icons/Html5Original";
import Css3 from "devicons-react/icons/Css3Original";
import { SiMaterialdesign } from "react-icons/si";

const logos = {
  kotlin: Kotlin,
  java: Java,
  javascript: Javascript,
  cpp: Cpp,
  python: Python,
  xml: Xml,
  firebase: Firebase,
  react: ReactLogo,
  vite: Vite,
  html5: Html5,
  css3: Css3,
};

// All project badges and skill previews share one set of vector symbols and gradient IDs.
export function SkillIcons() {
  return (
    <svg className="skill-symbols" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        {Object.entries(logos).map(([id, Icon]) => (
          <g key={id} id={"tech-" + id}>
            <Icon size={48} />
          </g>
        ))}
        <g id="tech-recycler" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="3" width="38" height="42" rx="9" fill="#8157dc" />
          <path d="M13 12h21M13 24h12M13 36h12" fill="none" stroke="#eae0ff" strokeWidth="4.2" />
          <path d="M35 19v18m-5-5 5 5 5-5" fill="none" stroke="#fff" strokeWidth="3.2" />
        </g>
        <g id="tech-glide">
          <rect x="2" y="5" width="44" height="38" rx="8" fill="#299f86" />
          <circle cx="32" cy="15" r="4.5" fill="#fff5a6" />
          <path d="m6 36 13-18 9 13 5-6 9 11Z" fill="#e1ffea" />
          <path d="m19 18 9 13-4 5H6Z" fill="#8ee4a2" />
        </g>
        <g id="tech-api" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeWidth="5">
          <path d="m14 12-11 12 11 12m20-24 11 12-11 12" stroke="#639bf7" />
          <path d="m28 7-8 34" stroke="#45cfd2" />
        </g>
        <g id="tech-c">
          <path fill="#719FD1" d="M24 1 44 12.5v23L24 47 4 35.5v-23Z" />
          <path fill="#2463a6" d="m4 35.5 40-23v23L24 47Z" />
          <path fill="#fff" d="M36 17a14 14 0 1 0 0 14l-6-3.5a7 7 0 1 1 0-7Z" />
        </g>
        <g id="tech-mvvm" strokeLinejoin="round" strokeWidth="3">
          {["#267DA3", "#1DB99F", "#5DEAB8"].map((fill, index) => (
            <path
              key={fill}
              transform={"translate(0 " + (2 - index) * 10 + ")"}
              fill={fill}
              stroke={fill}
              d="m24 3 19 10-19 10L5 13Z"
            />
          ))}
          <path fill="none" stroke="#156a69" d="m15 13 9 5 9-5-9-5Z" />
        </g>
        <g id="tech-hilt" fill="none" stroke="#ffad3d" strokeWidth="4.5" strokeLinecap="round">
          <path d="m24 10 0 14m-15 13 15-13 15 13" />
          <circle fill="#ffce5a" stroke="none" cx="24" cy="9" r="7" />
          <circle fill="#ff812b" stroke="none" cx="9" cy="37" r="7" />
          <circle fill="#ffad3d" stroke="none" cx="39" cy="37" r="7" />
          <path d="M20 24h8" />
        </g>
        <g id="tech-fragment">
          <rect x="4" y="4" width="40" height="40" rx="9" fill="#8152d6" />
          <rect x="9" y="10" width="30" height="7" rx="2" fill="#e0cfff" />
          <rect x="9" y="21" width="10" height="17" rx="2" fill="#b29aff" />
          <path fill="#fff" d="M23 23q0-2 2-2h12q2 0 2 2v13q0 2-2 2H25q-2 0-2-2v-3a3.5 3.5 0 0 0 0-7Z" />
        </g>
        <g id="tech-lottie">
          <circle cx="24" cy="24" r="23" fill="#00bba8" />
          <path
            d="M10 34C26 34 20 14 38 14"
            fill="none"
            stroke="white"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
        </g>
        <g id="tech-kmp">
          <path fill="#9560ff" d="M4 12 24 1l20 11-10 6-10-6-10 6Z" />
          <path fill="#536aff" d="m4 12 20 12v23L4 35Z" />
          <path fill="#d754f2" d="m44 12-20 12v23l20-12-10-11Z" />
          <path fill="#a85bff" d="M4 12 24 24 4 35Z" />
          <path fill="#f462b6" d="m24 24 20 11-20 12Z" />
        </g>
        <g id="tech-ui">
          <rect x="3" y="5" width="36" height="31" rx="6" fill="#ed6099" />
          <rect x="8" y="10" width="26" height="5" rx="2" fill="white" />
          <rect x="8" y="19" width="11" height="12" rx="2" fill="#ffbcca" />
          <path
            fill="#9546c9"
            stroke="#ffe1f1"
            strokeWidth="2.6"
            strokeLinejoin="round"
            d="m24 20 21 10-9 3 6 8-5 4-6-9-5 7Z"
          />
        </g>
        <g id="tech-view">
          <rect x="2" y="5" width="44" height="31" rx="6" fill="#3797da" />
          <rect x="6" y="9" width="36" height="23" rx="3" fill="#103568" />
          <path
            d="m12 25 7-7 7 6 9-9"
            fill="none"
            stroke="#64edff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M21 36h6v4h7v4H14v-4h7Z" fill="#63cffa" />
        </g>
        <g id="tech-material" color="#7693ff">
          <SiMaterialdesign size={48} />
        </g>
        <g id="tech-room">
          <path fill="#1c9772" d="M6 11h36v26c0 10-36 10-36 0Z" />
          <path d="M6 19c0 10 36 10 36 0v6c0 10-36 10-36 0Z" fill="#82edbc" />
          <ellipse cx="24" cy="11" rx="18" ry="7" fill="#50da9a" />
          <path d="M32 36h4" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g id="tech-firestore">
          <path fill="#ffce30" d="m5 39 4-33q.4-4 3-1l10 19 5-10q1-2 3-1l7 3 5 23-18 8Z" />
          <path fill="#f88e12" d="M5 39 22 8q2-3 4 0l6 12Z" />
          <path fill="#ffb400" d="M5 39 35 8q3-3 4 1l4 30-19 8Z" />
          <path
            stroke="#fff"
            strokeWidth="3.5"
            fill="none"
            strokeLinejoin="round"
            d="m15 30 11-5 10 5-10 5Zm0 6 11 5 10-5"
          />
        </g>
        <g id="tech-realtime">
          <rect width="42" height="42" rx="10" x="3" y="3" fill="#2f80ea" />
          <path
            d="M7 25h8l5-12 7 22 5-12h9"
            fill="none"
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.6"
          />
        </g>
        <g id="tech-retrofit" fill="none" strokeWidth="5.4" strokeLinejoin="round" strokeLinecap="round">
          <path stroke="#52d8ae" d="M6 19a14 14 0 0 1 14-9h18m-7-7 8 7-8 7" />
          <path stroke="#1da6ac" d="M42 29a14 14 0 0 1-14 9H10m7-7-8 7 8 7" />
        </g>
      </defs>
    </svg>
  );
}

export function SkillIcon({ id }) {
  return (
    <svg viewBox="0 0 48 48" className={"skill-icon icon-" + id} aria-hidden="true" focusable="false">
      <use href={"#tech-" + id} />
    </svg>
  );
}
