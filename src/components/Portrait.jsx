import { useState } from "react";

// The original portrait stays intact. The outline is in hero.jpg's 1200 × 1600 coordinates.
function PortraitPhoto() {
  return (
    <svg className="portrait-photo" viewBox="0 0 560 544" role="img" aria-label="Iqbal Hossain Sourov">
      <defs>
        <clipPath id="silhouette">
          <path d="M275 1580L312 1431L325 1390L305 1390Q301 1350 331 1284Q337 1261 322 1240Q285 1200 326 1121L287 1008Q260 979 254 938Q246 887 272 801Q278 747 319 712L443 626L463 563Q450 544 441 503Q420 504 409 468Q389 402 409 405L426 411L411 395L406 310Q411 286 432 260Q439 234 453 231Q478 201 510 206Q528 192 541 201Q562 181 586 193L620 216Q650 226 651 258Q680 261 685 338L695 380Q719 370 707 438Q708 486 686 484Q684 517 664 545L663 596L699 645L728 664Q758 667 785 685L841 704Q866 710 886 743L930 793L928 811L948 861L954 865L965 909L986 961Q1010 978 1006 1014L1019 1103Q1024 1177 996 1191L939 1213L855 1282Q866 1316 838 1406L838 1455L856 1496L842 1590Z" />
        </clipPath>
        <clipPath id="frame">
          <circle cx="280" cy="287" r="222" />
          <rect x="132" width="280" height="260" />
        </clipPath>
        <pattern id="print-dots" width="3.5" height="3.5" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".65" fill="#101110" opacity=".14" />
        </pattern>
        <linearGradient id="disk" x1="0" x2=".75" y1="0" y2="1">
          <stop stopColor="#d7ff80" />
          <stop offset=".63" stopColor="#b4f649" />
          <stop offset="1" stopColor="#82bf19" />
        </linearGradient>
      </defs>
      <circle cx="280" cy="287" r="222" fill="url(#disk)" />
      <circle cx="280" cy="287" r="222" fill="url(#print-dots)" />
      <g clipPath="url(#frame)">
        <g className="photo-lift">
          <g transform="translate(-6 -78) scale(.472)" clipPath="url(#silhouette)">
            <image
              href="/hero.jpg"
              width="1200"
              height="1600"
              style={{ filter: "grayscale(1) contrast(1.10) brightness(.92)" }}
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

function Droid() {
  return (
    <svg viewBox="0 0 144 108" className="android" aria-hidden="true">
      <defs>
        <radialGradient id="body" cx=".32" cy=".18" r=".84">
          <stop stopColor="#c8ff93" />
          <stop offset=".33" stopColor="#86f561" />
          <stop offset=".7" stopColor="#3fce53" />
          <stop offset=".94" stopColor="#20a441" />
          <stop offset="1" stopColor="#3ab764" />
        </radialGradient>
        <linearGradient id="antenna" x2=".5" y2="1">
          <stop stopColor="#adff76" />
          <stop offset="1" stopColor="#28b440" />
        </linearGradient>
        <linearGradient id="eye" x2=".4" y2="1">
          <stop stopColor="#435843" />
          <stop offset=".35" stopColor="#15251d" />
          <stop offset="1" stopColor="#030d07" />
        </linearGradient>
      </defs>
      <path stroke="url(#antenna)" strokeWidth="7" strokeLinecap="round" d="M24 9l17 27M117 9l-13 26" />
      <path fill="url(#body)" d="M6 86C7 51 36 22 72 22s65 28 66 64q0 11-66 11T6 86" />
      <ellipse cx="72" cy="87" rx="66" ry="10" fill="#117a35" />
      <ellipse className="blink" cx="48" cy="59" rx="6.5" ry="9.2" fill="url(#eye)" />
      <ellipse className="blink" cx="103" cy="59" rx="6.3" ry="9" fill="url(#eye)" />
    </svg>
  );
}

function Kotlin() {
  return (
    <svg viewBox="0 0 94 94" className="kotlin" aria-hidden="true">
      <defs>
        <linearGradient id="k" x1=".9" x2=".12" y1="0" y2=".94">
          <stop stopColor="#ff9042" />
          <stop offset=".27" stopColor="#f44979" />
          <stop offset=".61" stopColor="#bc39ec" />
          <stop offset="1" stopColor="#7154fc" />
        </linearGradient>
      </defs>
      <path d="M5 19l9-12 74 7-37 37 37 31-9 8H11Q5 90 5 84Z" fill="#5834b9" />
      <path d="M5 18l8-10 1 72-8 8Z" fill="#885dff" />
      <path
        d="M13 12Q13 6 20 6H84Q91 6 86 12L51 44 86 77Q91 82 84 82H19Q13 82 13 76Z"
        fill="url(#k)"
        stroke="#fff"
        strokeOpacity=".22"
      />
    </svg>
  );
}

export default function Portrait({ enabled }) {
  const [spinning, setSpinning] = useState(false);
  return (
    <div className="art">
      <div className="dots" />
      <svg className="orbits" viewBox="0 0 560 544" fill="none" aria-hidden="true">
        <circle
          className="dashed-ring"
          stroke="currentColor"
          cx="280"
          cy="287"
          r="245"
          strokeDasharray="3 6"
          opacity=".45"
        />
        <g className="orbiter" fill="var(--lime)">
          <path
            d="M280 42a245 245 0 0 1 82 14"
            fill="none"
            stroke="var(--lime)"
            strokeWidth="2"
            opacity=".6"
          />
          <circle cx="362" cy="56" r="12" opacity=".22" />
          <circle cx="362" cy="56" r="6" />
        </g>
        <g transform="rotate(-33 280 287)">
          <ellipse stroke="currentColor" cx="280" cy="287" rx="314" ry="129" opacity=".68" />
          <g className="comet" stroke="var(--lime)" strokeLinecap="round">
            <ellipse
              cx="280"
              cy="287"
              rx="314"
              ry="129"
              pathLength="100"
              strokeDasharray="9 41"
              strokeWidth="2"
              opacity=".6"
            />
            <ellipse
              cx="280"
              cy="287"
              rx="314"
              ry="129"
              pathLength="100"
              strokeDasharray=".05 49.95"
              strokeWidth="10"
            />
          </g>
        </g>
        <g fill="var(--lime)">
          <path className="twinkle" d="M93 63q2 24 24 26-22 2-24 26-2-24-24-26 22-2 24-26" />
          <path className="twinkle" d="M484 427q1 15 16 16-15 1-16 16-1-15-16-16 15-1 16-16" />
          <circle cx="519" cy="343" r="4" />
          <circle cx="52" cy="200" r="3" />
        </g>
      </svg>
      <PortraitPhoto />
      <button
        className={spinning ? "satellites spinning" : "satellites"}
        disabled={!enabled}
        aria-label="Spin the Android and Kotlin icons"
        title={enabled ? "Spin the icons" : undefined}
        onClick={() => setSpinning(true)}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setSpinning(false);
        }}
      >
        <span className="float droid-wrap">
          <Droid />
        </span>
        <span className="float kotlin-wrap">
          <Kotlin />
        </span>
      </button>
    </div>
  );
}
