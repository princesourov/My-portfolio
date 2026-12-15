import { useSite } from "../site";
import { FiMail } from "react-icons/fi";
import { useEffect, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { emails } from "../data/data";

function EmailForm() {
  const { t } = useSite();
  const [draft, setDraft] = useState("");
  const [feedback, show] = useState("");
  function compose(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = values.get("name").trim(),
      reply = values.get("reply").trim(),
      message = values.get("message").trim();
    if (!name || !message) {
      show(t("Please add your name and message.", "নাম ও মেসেজ লিখো।"));
      return;
    }
    const body = message + "\n\n" + name + "\n" + reply;
    setDraft(body);
    show(
      t(
        "Send the draft in your email app. If it didn’t open, copy the message below.",
        "ইমেইল অ্যাপে ড্রাফট থেকে পাঠাও। অ্যাপ না খুললে নিচে মেসেজটি কপি করো।",
      ),
    );
    window.location.href =
      "mailto:" +
      emails[0] +
      "?subject=" +
      encodeURIComponent("Portfolio enquiry from " + name) +
      "&body=" +
      encodeURIComponent(body);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      show(t("Message copied", "মেসেজ কপি হয়েছে"));
    } catch {
      document.getElementById("draft").select();
      show(t("Copy the selected message.", "নির্বাচিত লেখাটি কপি করো।"));
    }
  }
  return (
    <details className="compose">
      <summary>
        <FiMail />
        {t("Write a message", "মেসেজ লিখো")}
        <b aria-hidden="true">+</b>
      </summary>
      <form
        method="post"
        onSubmit={compose}
        onInput={() => {
          setDraft("");
          show("");
        }}
      >
        <label>
          {t("Name", "নাম")}
          <input name="name" autoComplete="name" maxLength={80} required />
        </label>
        <label>
          {t("Your email", "তোমার ইমেইল")}
          <input type="email" name="reply" autoComplete="email" maxLength={180} required />
        </label>
        <label>
          {t("Message", "মেসেজ")}
          <textarea
            name="message"
            maxLength={900}
            rows="4"
            required
            placeholder={t("Tell me about your project…", "প্রজেক্টটি সম্পর্কে লিখো…")}
          />
        </label>
        <div className="compose-actions">
          <small>
            {t("You’ll review and send it in your email app.", "ইমেইল অ্যাপে দেখে তারপর পাঠাতে পারবে।")}
          </small>
          <button className="button primary" type="submit">
            {t("Open email app", "ইমেইল অ্যাপ খোলো")} <FiArrowUpRight />
          </button>
        </div>
        {feedback && <p aria-live="polite">{feedback}</p>}
        {draft && (
          <>
            <textarea id="draft" aria-label={t("Email draft", "ইমেইলের ড্রাফট")} value={draft} readOnly />
            <button className="text-link" type="button" onClick={copy}>
              <FiCopy />
              {t("Copy message", "মেসেজ কপি করো")}
            </button>
          </>
        )}
      </form>
    </details>
  );
}
export default function Contact() {
  const { t } = useSite();
  const [copied, setCopied] = useState("");
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(""), 3000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyEmail(email, index) {
    try {
      await navigator.clipboard.writeText(email);
      setManual(false);
      setCopied(email);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("email-" + index));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setCopied("");
      setManual(true);
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <div className="eyebrow">{t("Contact", "যোগাযোগ")}</div>
        <h2>
          {t("Let’s build something", "একসঙ্গে কাজ করি")}
          <span>.</span>
        </h2>
        <p>
          {t(
            "Open to Android internships and freelance projects.",
            "অ্যান্ড্রয়েড ইন্টার্নশিপ ও ফ্রিল্যান্স প্রজেক্টে আগ্রহী।",
          )}
        </p>
        <div className="contact-actions">
          {emails.map((email, index) => (
            <div className={"email-pill " + (index === 0 ? "primary" : "secondary")} key={email}>
              <a href={"mailto:" + email} title="Open your email app">
                <span id={"email-" + index}>{email}</span>
                <FiArrowUpRight aria-hidden />
              </a>
              <button
                type="button"
                title="Copy email"
                aria-label={"Copy " + email}
                onClick={() => copyEmail(email, index)}
              >
                {copied === email ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
              </button>
            </div>
          ))}
        </div>
        <div role="status">
          {manual
            ? t("Select and copy the address above", "ঠিকানা সিলেক্ট করে কপি করো")
            : copied && t("Email copied", "ইমেইল কপি হয়েছে")}
        </div>
        <EmailForm />
      </div>
    </section>
  );
}
