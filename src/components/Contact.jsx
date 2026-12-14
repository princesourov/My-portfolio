import { useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { email } from "../data/data";

export default function Contact() {
  const address = useRef(null);
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setStatus("Select and copy the address above");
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
          <a href={"mailto:" + email} className="button primary" title="Open your email app">
            <span ref={address}>{email}</span> <FiArrowUpRight aria-hidden />
          </a>
          <button className="button secondary" onClick={copyEmail}>
            {status === "Email copied" ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />} Copy email
          </button>
        </div>
        <div role="status">{status}</div>
      </div>
    </section>
  );
}
