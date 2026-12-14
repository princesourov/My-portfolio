import { FiArrowUp } from "react-icons/fi";
import { Socials } from "./Common";

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} Iqbal Hossain Sourov</span>
        <Socials />
        <a href="#hero">
          Back to top <FiArrowUp aria-hidden />
        </a>
      </div>
    </footer>
  );
}
