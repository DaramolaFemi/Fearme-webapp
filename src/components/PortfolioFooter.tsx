import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaMedium,
  FaXTwitter,
} from "react-icons/fa6";
import Logo from "./Logo";

const socials = [
  { name: "GitHub", href: "https://github.com/DaramolaFemi", Icon: FaGithub },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/femi-daramola-1218591a3/",
    Icon: FaLinkedin,
  },
  { name: "X", href: "https://x.com/darams410", Icon: FaXTwitter },
  { name: "Medium", href: "https://medium.com/@daramola772", Icon: FaMedium },
  { name: "Instagram", href: "", Icon: FaInstagram },
];
const edge = "M0 4 C155 4 205 124 370 124 H1165 C1305 124 1365 103 1440 4";

export default function PortfolioFooter() {
  return (
    <div className="site-footer-shell">
      <div className="footer-curve" aria-hidden="true">
        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          focusable="false"
        >
          <path className="footer-fill" d={edge + " V131 H0 Z"} />
          <path d={edge} vectorEffect="non-scaling-stroke" />
          <path className="footer-light" d={edge} pathLength="100" />
        </svg>
      </div>
      <footer className="footer">
        <a className="wordmark" href="/#top" aria-label="Femi: back to top">
          <Logo />
        </a>
        <span className="footer-copyright">
          © {new Date().getFullYear()} Daramola Femi
        </span>
        <div className="footer-socials">
          {socials
            .filter(({ href }) => href)
            .map(({ name, href, Icon }) => (
              <a
                key={name}
                aria-label={name}
                title={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden="true" focusable="false" />
              </a>
            ))}
        </div>
        <a className="footer-back-to-top" href="#top">
          Back to top
        </a>
      </footer>
    </div>
  );
}
