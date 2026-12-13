import Logo from "./Logo";

export default function PortfolioFooter() {
  return (
    <div className="site-footer-shell">
      <div className="footer-curve" aria-hidden="true">
        <svg viewBox="0 0 1440 130" preserveAspectRatio="none" focusable="false">
          <path
            d="M0 18 C155 18 205 108 370 108 H1165 C1305 108 1365 92 1440 18"
            vectorEffect="non-scaling-stroke"
          />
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
          <a href="https://github.com/DaramolaFemi" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/femi-daramola-1218591a3/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com/darams410" target="_blank" rel="noopener noreferrer">X</a>
          <a href="https://medium.com/@daramola772" target="_blank" rel="noopener noreferrer">Medium</a>
        </div>
        <div className="footer-directory">
          <a href="/about">About Femi</a>
          <a href="/#poetry">Poetry</a>
        </div>
        <a className="footer-back-to-top" href="#top">Back to top</a>
      </footer>
    </div>
  );
}
