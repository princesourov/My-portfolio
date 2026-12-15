import { useSite } from "../site";
import { journey } from "../data/data";

export default function Experience() {
  const { bn, t } = useSite();
  const stages = [
    [
      "Development",
      "ডেভেলপমেন্ট",
      t("Public projects since 2025", "২০২৫ থেকে প্রকাশিত প্রজেক্ট"),
      "স্বাধীন অ্যান্ড্রয়েড ডেভেলপার",
      "ঢাকা, বাংলাদেশ",
      "ব্যক্তিগত হিসাব, অর্ডার ব্যবস্থাপনা ও ক্যাম্পাসের জন্য অ্যাপ বানাই।",
    ],
    [
      "Training",
      "প্রশিক্ষণ",
      "",
      "অ্যান্ড্রয়েড অ্যাপ ডেভেলপমেন্ট",
      "ক্রিয়েটিভ আইটি ইনস্টিটিউট, ঢাকা",
      "কোটলিন দিয়ে অ্যান্ড্রয়েড অ্যাপ তৈরির ইন্ডাস্ট্রিয়াল অ্যাটাচমেন্ট।",
    ],
    [
      "University",
      "বিশ্ববিদ্যালয়",
      t("2026 – present", "২০২৬ থেকে চলমান"),
      "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিংয়ে বিএসসি",
      "বাংলাদেশ ইউনিভার্সিটি অব বিজনেস অ্যান্ড টেকনোলজি",
      "বিইউবিটিতে পড়ছি এবং বিশ্ববিদ্যালয়ের আইটি ক্লাবে অংশ নিচ্ছি।",
    ],
    [
      "Diploma",
      "ডিপ্লোমা",
      t("2021–22 session", "সেশন ২০২১–২২"),
      "ডিপ্লোমা ইন ইঞ্জিনিয়ারিং",
      "কুড়িগ্রাম পলিটেকনিক ইনস্টিটিউট",
      "কম্পিউটার সায়েন্স অ্যান্ড টেকনোলজি",
    ],
  ];
  return (
    <section className="section wrap background" id="experience" aria-labelledby="experience-heading">
      <div>
        <div className="eyebrow">{t("Background", "আমার পথচলা")}</div>
        <h2 id="experience-heading">
          {t("Experience", "অভিজ্ঞতা")}
          <br /> {t("& education", "ও শিক্ষা")}
          <span>.</span>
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
              <small>
                {stages[index][bn ? 1 : 0]} {stages[index][2] && <span>{stages[index][2]}</span>}
              </small>
              <h3>{t(title, stages[index][3])}</h3>
              <strong>{t(place, stages[index][4])}</strong>
              <p>{t(body, stages[index][5])}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
