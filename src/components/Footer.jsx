import { FiArrowUp } from "react-icons/fi";
import { Socials } from "./Common";

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <span>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Iqbal Hossain Sourov
        </span>
        <Socials />
        <a href="#hero">
          Back to top <FiArrowUp aria-hidden />
        </a>
      </div>
    </footer>
  );
}
