import { useSite } from "../site";
import { FiArrowUp } from "react-icons/fi";
import { Socials } from "./Common";

export default function Footer() {
  const { t, section } = useSite();
  return (
    <footer>
      <div className="wrap footer-inner">
        <span>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Iqbal Hossain Sourov
        </span>
        <Socials />
        <a href={section("hero")}>
          {t("Back to top", "উপরে যাও")} <FiArrowUp aria-hidden />
        </a>
      </div>
    </footer>
  );
}
