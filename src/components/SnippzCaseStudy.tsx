import ScrollReveal, { ReadingProgress } from "./ScrollReveal";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import PortfolioFooter from "./PortfolioFooter";
import "./immortal-case-study.css";
import "./snippz-case-study.css";

const previewUrl =
  "https://snippz-barbershop-pcc0v4zb4-daramola-femis-projects.vercel.app/";

export default function SnippzCaseStudy() {
  return (
    <>
      <ReadingProgress />
      <a className="skip-link" href="#snippz-case-main">
        Skip to case study
      </a>
      <header id="top" className="case-header snippz-case-header">
        <a
          href="/#work"
          className="wordmark"
          aria-label="Femi: back to selected work"
        >
          <Logo />
        </a>
        <span className="case-header-title">Snippz / Case study</span>
        <div className="case-header-actions">
          <ThemeToggle />
          <a href="/#work" className="case-back-link">
            Back to work
          </a>
        </div>
      </header>

      <main id="snippz-case-main" className="snippz-case-study">
        <section className="snippz-case-hero" aria-labelledby="snippz-title">
          <div className="snippz-case-rail">
            <span>Brand direction / UX / Development</span>
            <span>Chino · Jurupa Valley · Menifee</span>
          </div>
          <ScrollReveal className="snippz-case-title">
            <p>SNIPPZ BARBER / BEAUTY</p>
            <h1 id="snippz-title">
              Three shops.
              <em>One unmistakable rhythm.</em>
            </h1>
          </ScrollReveal>
          <div className="snippz-case-intro">
            <ScrollReveal>
              <p>
                I rebuilt Snippz as an editorial experience for both barbering
                and beauty: real shop photography, direct booking routes, and a
                visual system capable of holding three distinct locations.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <dl>
                <div>
                  <dt>Role</dt>
                  <dd>Design direction, frontend, interaction</dd>
                </div>
                <div>
                  <dt>Build</dt>
                  <dd>Next.js, React, TypeScript, Motion</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>2026</dd>
                </div>
              </dl>
            </ScrollReveal>
          </div>
          <ScrollReveal className="snippz-hero-frame">
            <img
              src="/Images/case-studies/snippz/hero.webp"
              alt="Snippz homepage showing the Good Taste. No Rulebook. hero, real shop photography, and the old-school/new-school barber tool composition"
              width={1024}
              height={1800}
            />
            <span className="snippz-frame-label">01 / First impression</span>
          </ScrollReveal>
        </section>

        <section className="snippz-case-statement">
          <ScrollReveal>
            <span>The brief</span>
            <h2>
              Do not make a barbershop template.
              <em>Make Snippz feel like Snippz.</em>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <p>
              The brand lives between old-school discipline and new-school
              instinct. That tension became the design language: warm paper and
              steel, blunt typography and elegant serif moments, red urgency and
              carefully controlled photography.
            </p>
          </ScrollReveal>
        </section>

        <section
          className="snippz-case-spread"
          aria-labelledby="snippz-system-title"
        >
          <div className="snippz-section-marker">
            <span>02</span>
            <span>The system</span>
          </div>
          <ScrollReveal className="snippz-spread-copy">
            <h2 id="snippz-system-title">
              A site that changes register without losing its voice.
            </h2>
            <p>
              Barbering and beauty needed equal weight. The pages move from
              service clarity to a photographic archive, while the typography,
              color and repeated location cues keep the experience coherent.
            </p>
          </ScrollReveal>
          <div className="snippz-screen-pair">
            <ScrollReveal>
              <figure className="snippz-screen snippz-screen-dark">
                <img
                  src="/Images/case-studies/snippz/services.webp"
                  alt="Snippz locations and service pricing sections"
                  width={1024}
                  height={2100}
                  loading="lazy"
                />
                <figcaption>Clear routes / prices by location</figcaption>
              </figure>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <figure className="snippz-screen snippz-screen-paper">
                <img
                  src="/Images/case-studies/snippz/archive.webp"
                  alt="Snippz photographic archive with The Cut, The Craft and The Culture"
                  width={1024}
                  height={2400}
                  loading="lazy"
                />
                <figcaption>Real work / arranged like an archive</figcaption>
              </figure>
            </ScrollReveal>
          </div>
        </section>

        <section
          className="snippz-case-decisions"
          aria-labelledby="snippz-decisions-title"
        >
          <div className="snippz-section-marker">
            <span>03</span>
            <span>Design decisions</span>
          </div>
          <ScrollReveal>
            <h2 id="snippz-decisions-title">The details had jobs to do.</h2>
          </ScrollReveal>
          <div className="snippz-decision-grid">
            <ScrollReveal>
              <article>
                <div className="snippz-decision-label"><span>A</span><span>Identity system</span></div>
                <div className="snippz-decision-visual snippz-spine-visual" aria-hidden="true">
                  <div className="snippz-palette"><i /><i /><i /><i /></div>
                  <div className="snippz-spine-words"><span>BARBER</span><span>BEAUTY</span><span>THREE SHOPS</span></div>
                </div>
                <h3>One visual spine</h3>
                <p>
                  Black, warm ivory, brass and red hold together men’s cuts,
                  color work, makeup and three shop interiors.
                </p>
              </article>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <article>
                <div className="snippz-decision-label"><span>B</span><span>Booking path</span></div>
                <div className="snippz-decision-visual snippz-route-visual" aria-hidden="true">
                  <div className="snippz-route-locations"><span>CHI</span><span>JRV</span><span>MEN</span></div>
                  <div className="snippz-route-line"><i /><i /><i /></div>
                  <strong>FIND YOUR CHAIR</strong>
                </div>
                <h3>Booking stays close</h3>
                <p>
                  Each location has a direct route to its chair, services and
                  Booksy handoff without turning the site into a booking widget.
                </p>
              </article>
            </ScrollReveal>
            <ScrollReveal delay={0.12}>
              <article>
                <div className="snippz-decision-label"><span>C</span><span>Motion language</span></div>
                <div className="snippz-decision-visual snippz-motion-visual" aria-hidden="true">
                  <div className="snippz-motion-frame"><i /><b /></div>
                  <div className="snippz-motion-frame"><i /><b /></div>
                  <div className="snippz-motion-frame"><i /><b /></div>
                  <div className="snippz-motion-count"><span>01</span><span>02</span><span>03</span></div>
                </div>
                <h3>Motion with restraint</h3>
                <p>
                  Images pin, bands travel and sections reveal gradually.
                  Movement supports the edit instead of becoming decoration.
                </p>
              </article>
            </ScrollReveal>
          </div>
        </section>

        <section
          className="snippz-full-page"
          aria-labelledby="snippz-full-title"
        >
          <ScrollReveal className="snippz-full-copy">
            <span>04 / The full page</span>
            <h2 id="snippz-full-title">
              The complete homepage, not a flattened hero.
            </h2>
            <p>
              Captured from the finished responsive build on December 3, 2026.
            </p>
          </ScrollReveal>
          <ScrollReveal className="snippz-full-browser">
            <div className="snippz-browser-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>snippz / homepage</span>
            </div>
            <img
              src="/Images/case-studies/snippz/home-full.webp"
              alt="Complete Snippz Barber and Beauty homepage from navigation through footer"
              width={820}
              height={9695}
              loading="lazy"
            />
          </ScrollReveal>
        </section>

        <section className="snippz-case-outro">
          <ScrollReveal>
            <p>SNIPPZ / 2026</p>
            <h2>
              Good taste.
              <br />
              <em>No rulebook.</em>
            </h2>
            <a href={previewUrl} target="_blank" rel="noopener noreferrer">
              View the live preview
            </a>
          </ScrollReveal>
        </section>
      </main>
      <PortfolioFooter />
    </>
  );
}
