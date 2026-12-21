import { useState } from "react";
import ScrollReveal, { ReadingProgress } from "./ScrollReveal";
import PortfolioHeader from "./PortfolioHeader";
import PortfolioFooter from "./PortfolioFooter";
import "./immortal-case-study.css";
import "./snippz-case-study.css";

const previewUrl = "https://snippz-barbershop.vercel.app/";

const screens = [
  {
    label: "Home",
    image: "top",
    alt: "Snippz homepage with both shops, cuts and colour work",
  },
  {
    label: "Shops",
    image: "locations",
    alt: "Location selector for Chino and Jurupa Valley",
  },
  { label: "Prices", image: "services", alt: "Chino service menu with prices" },
  {
    label: "Work",
    image: "work",
    alt: "The Cut, The Craft, The Culture photo archive",
  },
];
export default function SnippzCaseStudy() {
  const [screen, setScreen] = useState(screens[0]);
  return (
    <>
      <ReadingProgress />
      <a className="skip-link" href="#snippz-case-main">
        Skip to case study
      </a>
      <div id="top">
        <PortfolioHeader />
      </div>
      <nav aria-label="Project carousel">
        <a className="case-return" href="/#project-snippz">
          Back to selected work
        </a>
      </nav>

      <main id="snippz-case-main" className="snippz-case-study">
        <section className="snippz-case-hero" aria-labelledby="snippz-title">
          <div className="snippz-case-rail">
            <span>Brand direction / UX / Development</span>
            <span>Chino · Jurupa Valley</span>
          </div>
          <ScrollReveal className="snippz-case-title">
            <p>SNIPPZ BARBER / BEAUTY</p>
            <h1 id="snippz-title">
              Two shops.
              <em>One unmistakable rhythm.</em>
            </h1>
          </ScrollReveal>
          <div className="snippz-case-intro">
            <ScrollReveal>
              <p>
                I rebuilt Snippz as an editorial experience for both barbering
                and beauty: real shop photography, direct booking routes, and a
                visual system capable of holding two distinct locations.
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
            <video
              controls
              muted
              loop
              playsInline
              preload="none"
              poster="/Images/case-studies/snippz/feature-poster.webp"
              aria-label="Snippz responsive website showcase"
              width={1280}
              height={720}
            >
              <source src="/Video/snippz-feature-loop.mp4" type="video/mp4" />
              <a href="/Video/snippz-feature-loop.mp4">
                Download the responsive showcase
              </a>
            </video>
            <span className="snippz-frame-label">
              01 / Desktop and mobile · 24 seconds
            </span>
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
          className="snippz-before"
          aria-labelledby="snippz-before-title"
        >
          <div className="snippz-section-marker">
            <span>Original site / audit</span>
            <span>Captured December 4, 2026</span>
          </div>
          <div className="snippz-before-heading">
            <ScrollReveal>
              <p>Before the rebuild</p>
              <h2 id="snippz-before-title">
                The information was there. The brand was harder to find.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <p>
                The original Squarespace site carried real history, useful
                booking links and strong shop photography. But its inherited
                structure treated those pieces as separate blocks instead of one
                experience across both shops.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal className="snippz-before-hero">
            <figure>
              <img
                src="/Images/case-studies/snippz/original-site/home.png"
                alt="Original Snippz website hero with a dark shop photograph, centered logo and A Modern Twist on Classic Cuts headline"
                width={1348}
                height={721}
                loading="lazy"
              />
              <figcaption>
                <span>01 / Opening</span>
                <p>
                  A strong interior image was present, but the heavy overlay,
                  floating navigation and generic headline softened the
                  personality already inside the photograph.
                </p>
              </figcaption>
            </figure>
          </ScrollReveal>

          <div className="snippz-before-details">
            <ScrollReveal>
              <figure>
                <img
                  src="/Images/case-studies/snippz/original-site/reservations.png"
                  alt="Original Snippz reservations section separating phone calls and Booksy buttons"
                  width={1348}
                  height={716}
                  loading="lazy"
                />
                <figcaption>
                  <span>02 / Booking</span>
                  <p>
                    Calls and Booksy competed in one long panel. The rebuild
                    gives every shop a named route, then keeps its services and
                    booking handoff together.
                  </p>
                </figcaption>
              </figure>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <figure>
                <img
                  src="/Images/case-studies/snippz/original-site/about.png"
                  alt="Original Snippz about section with long paragraphs and location information"
                  width={1348}
                  height={1286}
                  loading="lazy"
                />
                <figcaption>
                  <span>03 / Story</span>
                  <p>
                    The barber-and-beauty story lived inside dense copy. We
                    moved that distinction into the visual system, so visitors
                    can understand it before they read every word.
                  </p>
                </figcaption>
              </figure>
            </ScrollReveal>
          </div>

          <ScrollReveal className="snippz-before-conclusion">
            <span>Why this direction</span>
            <p>
              We kept the real interiors, the directness and the old-school
              confidence. We removed the template rhythm, gave both shops one
              editorial spine, and made photography, location and booking behave
              like parts of the same brand.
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
                  src="/Images/case-studies/snippz/current-locations.webp"
                  alt="Choose your place with Chino and Jurupa Valley tabs"
                  width={1680}
                  height={980}
                  loading="lazy"
                />
                <figcaption>Choose a shop / Chino or Jurupa Valley</figcaption>
              </figure>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <figure className="snippz-screen snippz-screen-paper">
                <img
                  src="/Images/case-studies/snippz/current-services.webp"
                  alt="Chino haircut menu and prices with a switch to Jurupa Valley"
                  width={1680}
                  height={980}
                  loading="lazy"
                />
                <figcaption>Compare services / prices by shop</figcaption>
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
            <h2 id="snippz-decisions-title">
              <span>The details had</span>
              <span>jobs to do.</span>
            </h2>
          </ScrollReveal>
          <div className="snippz-decision-grid">
            <ScrollReveal>
              <article>
                <div className="snippz-decision-label">
                  <span>A</span>
                  <span>Identity system</span>
                </div>
                <div
                  className="snippz-decision-visual snippz-spine-visual"
                  aria-hidden="true"
                >
                  <div className="snippz-palette">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="snippz-spine-words">
                    <span>BARBER</span>
                    <span>BEAUTY</span>
                    <span>TWO SHOPS</span>
                  </div>
                </div>
                <h3>One visual spine</h3>
                <p>
                  Black, warm ivory, brass and red hold together men’s cuts,
                  color work, makeup and two shop interiors.
                </p>
              </article>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <article>
                <div className="snippz-decision-label">
                  <span>B</span>
                  <span>Booking path</span>
                </div>
                <div
                  className="snippz-decision-visual snippz-route-visual"
                  aria-hidden="true"
                >
                  <div className="snippz-route-locations">
                    <span>Chino</span>
                    <span>Jurupa Valley</span>
                  </div>
                  <div className="snippz-route-line">
                    <i />
                    <i />
                  </div>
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
                <div className="snippz-decision-label">
                  <span>C</span>
                  <span>Motion language</span>
                </div>
                <div
                  className="snippz-decision-visual snippz-motion-visual"
                  aria-hidden="true"
                >
                  <div className="snippz-motion-frame">
                    <i />
                    <b />
                  </div>
                  <div className="snippz-motion-frame">
                    <i />
                    <b />
                  </div>
                  <div className="snippz-motion-frame">
                    <i />
                    <b />
                  </div>
                  <div className="snippz-motion-count">
                    <span>01</span>
                    <span>02</span>
                    <span>03</span>
                  </div>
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
            <span>04 / The homepage</span>
            <h2 id="snippz-full-title">Two shops. One front door.</h2>
            <p>
              Chino and Jurupa Valley share a homepage. Each has its own team,
              prices and booking link.
            </p>
            <div className="snippz-full-notes">
              <p>
                I put the cuts beside the interiors so visitors can see the work
                and recognise the room they’ll walk into.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal className="snippz-full-browser">
            <div
              className="snippz-browser-bar"
              role="group"
              aria-label="Explore the Snippz homepage"
            >
              {screens.map((item) => (
                <button
                  type="button"
                  key={item.image}
                  aria-pressed={item === screen}
                  onClick={() => setScreen(item)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <img
              src={`/Images/case-studies/snippz/current-${screen.image}.webp`}
              alt={screen.alt}
              width={1680}
              height={980}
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
