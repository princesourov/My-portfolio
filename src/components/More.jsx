import { FiArrowUpRight, FiSmartphone, FiPenTool, FiGlobe } from "react-icons/fi";
import { useSite } from "../site";
import { notes } from "../data/notes";

export function Services() {
  const { t, link } = useSite();
  const services = [
    [
      FiSmartphone,
      t("Android apps", "অ্যান্ড্রয়েড অ্যাপ"),
      t(
        "Kotlin apps that keep working offline, with local storage and reports.",
        "অফলাইনেও ব্যবহারযোগ্য কোটলিন অ্যাপ, লোকাল স্টোরেজ ও রিপোর্ট।",
      ),
      "hisab",
      "Hisab",
    ],
    [
      FiPenTool,
      t("UI & UX design", "ইউআই ও ইউএক্স ডিজাইন"),
      t(
        "Mobile forms, dashboards and flows for everyday business tasks.",
        "দৈনন্দিন ব্যবসার জন্য মোবাইল ফর্ম, ড্যাশবোর্ড ও ব্যবহারবান্ধব স্ক্রিন।",
      ),
      "nestify",
      "Nestify",
    ],
    [
      FiGlobe,
      t("Web development", "ওয়েব ডেভেলপমেন্ট"),
      t(
        "Responsive React storefronts with shopping carts and admin tools.",
        "কার্ট ও অ্যাডমিন টুলসহ রেসপনসিভ React স্টোরফ্রন্ট।",
      ),
      "maiq",
      "MAIQ Store",
    ],
  ];
  return (
    <section id="services" className="section wrap services">
      <div className="eyebrow">{t("Services", "সেবা")}</div>
      <h2>
        {t("What I can build", "যা বানাতে পারি")}
        <span>.</span>
      </h2>
      <div className="offerings">
        {services.map(([Icon, title, desc, id, project]) => (
          <a href={link("/projects/" + id)} key={id}>
            <Icon className="offer-icon" />
            <h3>{title}</h3>
            <p>{desc}</p>
            <span className="text-link">
              {project} <FiArrowUpRight />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Notes() {
  const { link, t } = useSite();
  return (
    <section id="notes" className="section wrap notes">
      <div>
        <div className="eyebrow">{t("Blog", "ব্লগ")}</div>
        <h2>
          {t("Developer notes", "ডেভেলপার নোট")}
          <span>.</span>
        </h2>
      </div>
      <div>
        {notes.map((note) => (
          <a key={note.slug} href={link("/notes/" + note.slug)}>
            <div>
              <small>{note.topic}</small>
              <h3>{t(...note.title)}</h3>
            </div>
            <FiArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  );
}
