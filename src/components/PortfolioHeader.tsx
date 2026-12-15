import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import Arrow from "./Arrow";

// The raspberry leaf dips under the lettering and returns to dot the i.
function signName(link: HTMLAnchorElement, click: boolean) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const letters = Array.from(link.querySelectorAll("svg path"));
  const leaf = letters.pop();
  if (!leaf) return;
  const tone = getComputedStyle(link).getPropertyValue("--accent").trim();
  letters.forEach((letter, i) => {
    letter.getAnimations().forEach((a) => a.cancel());
    letter.animate(
      [
        { transform: "translateY(0)", fill: "currentColor" },
        { transform: "translateY(-5px)", fill: tone, offset: 0.38 },
        { transform: "translateY(0)", fill: "currentColor" },
      ],
      { duration: 560, delay: i * (click ? 115 : 70), easing: "ease-in-out" },
    );
  });
  leaf.getAnimations().forEach((a) => a.cancel());
  leaf.animate(
    click
      ? [
          "none",
          "translate(-38px, -8px) rotate(-45deg)",
          "translate(-122px, 12px) rotate(-120deg)",
          "translate(-104px, 52px) rotate(-210deg)",
          "translate(-22px, 49px) rotate(-300deg)",
          "translate(3px, 17px) rotate(-345deg)",
          "rotate(-360deg)",
        ].map((transform) => ({ transform }))
      : [
          { transform: "none" },
          { transform: "translateY(-5px) rotate(55deg) scale(1.24)" },
          { transform: "none" },
        ],
    { duration: click ? 1060 : 660, easing: "ease-in-out" },
  );
}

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
        onPointerEnter={
          home
            ? (e) => {
                if (e.pointerType === "mouse") signName(e.currentTarget, false);
              }
            : undefined
        }
        onFocus={
          home
            ? (e) => {
                if (e.currentTarget.matches(":focus-visible"))
                  signName(e.currentTarget, false);
              }
            : undefined
        }
        onClick={home ? (e) => signName(e.currentTarget, true) : undefined}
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
