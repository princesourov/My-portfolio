import { useEffect, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { emails } from "../data/data";

export default function Contact() {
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
        <div className="eyebrow">Contact</div>
        <h2>
          Let’s build something<span>.</span>
        </h2>
        <p>Open to Android internships and freelance projects.</p>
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
          {manual ? "Select and copy the address above" : copied && "Email copied"}
        </div>
      </div>
    </section>
  );
}
