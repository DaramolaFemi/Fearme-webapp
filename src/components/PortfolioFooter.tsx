import Logo from "./Logo";

export default function PortfolioFooter() {
  return (
    <footer className="footer">
      <a className="wordmark" href="/#top" aria-label="Femi: back to top">
        <Logo />
      </a>
      <span className="footer-copyright">
        © {new Date().getFullYear()} Daramola Femi
      </span>
      <div className="footer-socials">
        <a
          href="https://github.com/DaramolaFemi"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/femi-daramola-1218591a3/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href="https://x.com/darams410"
          target="_blank"
          rel="noopener noreferrer"
        >
          X
        </a>
        <a
          href="https://medium.com/@daramola772"
          target="_blank"
          rel="noopener noreferrer"
        >
          Medium
        </a>
      </div>
      <a className="footer-back-to-top" href="#top">
        Back to top
      </a>
    </footer>
  );
}
