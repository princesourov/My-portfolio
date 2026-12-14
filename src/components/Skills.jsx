import { useState } from "react";
import { FiCheck, FiCode, FiDatabase } from "react-icons/fi";
import { SiAndroid } from "react-icons/si";
import { SkillIcon, SkillIcons } from "./SkillIcons";
import "./skills.css";

const groups = [
  {
    title: "Languages",
    Icon: FiCode,
    skills: [
      ["kotlin", "Kotlin", "#bd76ff", "I build native Android apps like Hisab and Nestify with Kotlin."],
      ["java", "Java", "#ff8063", "Object-oriented programming and Android development."],
      [
        "javascript",
        "JavaScript",
        "#f4d83c",
        "JavaScript powers the interactive app previews on this site.",
      ],
      ["c", "C", "#77aaff", "I use C to practice pointers, memory management and file handling."],
      ["cpp", "C++", "#5295f5", "Classes, inheritance and operator overloading in my C++ coursework."],
      ["python", "Python", "#ffcd46", "Scripting, data processing and small automation tasks."],
    ],
  },
  {
    title: "Android",
    Icon: SiAndroid,
    skills: [
      [
        "xml",
        "XML",
        "#6bce9a",
        "I use XML to define Android screen layouts, colors and reusable styles.",
      ],
      [
        "mvvm",
        "MVVM",
        "#46dbaf",
        "Model–View–ViewModel separates screen rendering from app logic and data.",
      ],
      [
        "hilt",
        "Hilt",
        "#ffac44",
        "Hilt supplies dependencies such as repositories to Android components.",
      ],
      [
        "fragment",
        "BaseFragment",
        "#ae8aff",
        "A shared base for common fragment setup and view binding.",
      ],
      ["lottie", "Lottie", "#18c6b9", "Lightweight vector animations for app screens and interactions."],
      [
        "kmp",
        "KMP",
        "#9f75ff",
        "Kotlin Multiplatform shares Kotlin code across Android, iOS and other platforms.",
      ],
      ["ui", "UI/UX", "#ed76ab", "Designing clear layouts, readable type and intuitive navigation."],
      [
        "view",
        "ViewModel",
        "#58c5f4",
        "ViewModel keeps screen state available across Android configuration changes.",
      ],
      [
        "material",
        "Material Design",
        "#849eff",
        "Consistent Android interfaces with Material components, color and typography.",
      ],
    ],
  },
  {
    title: "Data & APIs",
    Icon: FiDatabase,
    skills: [
      ["room", "Room", "#58db9f", "Room stores transactions locally so Hisab can work offline."],
      [
        "firestore",
        "Firestore",
        "#ffb331",
        "A cloud database for organizing app data into documents and collections.",
      ],
      [
        "realtime",
        "Realtime Database",
        "#63a2ff",
        "Firebase keeps messages in sync between people chatting in Kotha.",
      ],
      ["retrofit", "Retrofit", "#40d0c1", "A type-safe way to connect Android apps to web APIs."],
    ],
  },
];

const sequence = groups.flatMap((group) => group.skills);

function Spotlight({ skill }) {
  const [id, name, , detail] = skill;
  return (
    <div className="skill-feature">
      <div className="skill-stage" aria-hidden="true">
        <div className="stage-floor">
          <i />
          <i />
          <i />
        </div>
        <div className="stage-stars">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="stage-art">
          <SkillIcon id={id} />
        </div>
      </div>
      <div className="skill-caption">
        <h3>{name}</h3>
        <p>{detail}</p>
      </div>
    </div>
  );
}

export default function Skills() {
  const [selected, setSelected] = useState(sequence[0]);
  const [replay, setReplay] = useState(0);
  return (
    <section
      className="section skills"
      id="skills"
      aria-labelledby="skills-title"
      style={{ "--highlight": selected[2] }}
    >
      <SkillIcons />
      <div className="wrap skill-layout">
        <div className="skill-intro">
          <div className="eyebrow">Skills</div>
          <h2 id="skills-title">
            My toolkit<span>.</span>
          </h2>
        </div>
        <div className="skill-preview" aria-live="polite" aria-atomic="true">
          <Spotlight key={replay} skill={selected} />
        </div>
        <div className="skill-groups">
          {groups.map(({ title, Icon, skills }) => (
            <div className="skill-group" key={title}>
              <h3>
                <Icon aria-hidden />
                {title}
              </h3>
              <ul>
                {skills.map((skill, index) => {
                  const [id, name, tint] = skill;
                  const active = selected === skill;
                  return (
                    <li
                      key={id}
                      style={{ "--tint": tint, "--order": index, "--beat": sequence.indexOf(skill) }}
                    >
                      <button
                        type="button"
                        className="skill"
                        aria-pressed={active}
                        onClick={() => {
                          setSelected(skill);
                          setReplay((n) => n + 1);
                        }}
                      >
                        <span className="skill-badge" key={active ? replay : "idle"}>
                          <SkillIcon id={id} />
                        </span>
                        <span>{name}</span>
                        {active && <FiCheck className="skill-check" aria-hidden />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
