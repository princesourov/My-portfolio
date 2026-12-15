import { useSite } from "../site";
import { useState } from "react";
import { FiCheck, FiCode, FiDatabase } from "react-icons/fi";
import { SiAndroid } from "react-icons/si";
import { SkillIcon } from "./SkillIcons";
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

const skillsBn = [
  "Hisab আর Nestify-এর মতো নেটিভ অ্যাপ বানাই কোটলিনে।",
  "অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং ও অ্যান্ড্রয়েড ডেভেলপমেন্ট।",
  "এই সাইটের ইন্টার‌্যাক্টিভ ডেমোতে জাভাস্ক্রিপ্ট ব্যবহার করেছি।",
  "পয়েন্টার, মেমোরি ও ফাইল নিয়ে কাজ করি।",
  "ক্লাস, ইনহেরিট্যান্স ও অপারেটর ওভারলোডিংয়ের চর্চা।",
  "স্ক্রিপ্ট লেখা, ডেটা প্রসেসিং ও অটোমেশন।",
  "অ্যাপের লেআউট, রং ও স্টাইল তৈরি করি।",
  "স্ক্রিন, লজিক আর ডেটা আলাদা করে রাখার পদ্ধতি।",
  "অ্যাপের বিভিন্ন অংশে প্রয়োজনীয় ডিপেন্ডেন্সি যোগ করি।",
  "ফ্র্যাগমেন্টের সাধারণ সেটআপ আর ভিউ বাইন্ডিং এক জায়গায় রাখি।",
  "অ্যাপে হালকা ভেক্টর অ্যানিমেশন ব্যবহার করি।",
  "একই কোটলিন কোড একাধিক প্ল্যাটফর্মে ব্যবহারের উপায়।",
  "সহজ নেভিগেশন ও পাঠযোগ্য ইন্টারফেস ডিজাইন করি।",
  "স্ক্রিনের ডেটা আর অবস্থা ধরে রাখতে ব্যবহার করি।",
  "নকশা ও কম্পোনেন্টের সামঞ্জস্য বজায় রাখি।",
  "Hisab-এর লেনদেন অফলাইনে সংরক্ষণ করি।",
  "ক্লাউডে ডকুমেন্ট ও কালেকশনে তথ্য রাখা যায়।",
  "Kotha-তে দুই পাশের বার্তা আপডেট রাখি।",
  "ওয়েব এপিআইয়ের সঙ্গে অ্যান্ড্রয়েড অ্যাপের সংযোগ তৈরি করি।",
];
function Spotlight({ skill }) {
  const { t } = useSite();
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
        <p>{t(detail, skillsBn[sequence.indexOf(skill)])}</p>
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useSite();
  const [selected, setSelected] = useState(sequence[0]);
  const [replay, setReplay] = useState(0);
  return (
    <section
      className="section skills"
      id="skills"
      aria-labelledby="skills-title"
      style={{ "--highlight": selected[2] }}
    >
      <div className="wrap skill-layout">
        <div className="skill-intro">
          <div className="eyebrow">{t("Skills", "দক্ষতা")}</div>
          <h2 id="skills-title">
            {t("My toolkit", "আমার টুলকিট")}
            <span>.</span>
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
                {t(
                  title,
                  { Languages: "প্রোগ্রামিং ভাষা", Android: "অ্যান্ড্রয়েড", "Data & APIs": "ডেটা ও এপিআই" }[
                    title
                  ],
                )}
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
