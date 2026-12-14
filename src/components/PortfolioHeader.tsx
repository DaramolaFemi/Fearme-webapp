import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import Arrow from "./Arrow";
export default function PortfolioHeader({ home = false }: { home?: boolean }) {
  const { translate } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function close(event: KeyboardEvent) {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);
  return (
    <header className="header">
      <a
        href={home ? "#top" : "/"}
        className="wordmark"
        aria-label="Femi: home"
      >
        <Logo />
      </a>
      <nav
        aria-label="Main navigation"
        id="navigation"
        className={menuOpen ? "nav open" : "nav"}
      >
        {[
          ["Work", "#work"],
          ["Documentation", "#documentation"],
          ["Poetry", "#poetry"],
          ["About", "/about"],
          ["Philosophy", "/philosophy"],
          ["Testimonials", "/reviews"],
          ["Contact", "#contact"],
        ].map(([label, href]) => (
          <a
            key={href}
            href={!home && href.startsWith("#") ? "/" + href : href}
            onClick={() => setMenuOpen(false)}
          >
            {translate(label)}
          </a>
        ))}
        <a
          className="resume"
          href="/Images/CV.pdf"
          download="Daramola-Femi-CV.pdf"
        >
          {translate("Download résumé (PDF)")} <Arrow direction="down" />
        </a>
        {home && <LanguageSwitcher />}
      </nav>
      <div className="header-controls">
        <ThemeToggle />
        <button
          ref={menuButton}
          className="menu-toggle"
          aria-controls="navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {translate(menuOpen ? "Close" : "Menu")}
        </button>
      </div>
    </header>
  );
}
