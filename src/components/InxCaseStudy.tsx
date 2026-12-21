import PortfolioFooter from "./PortfolioFooter";
import PortfolioHeader from "./PortfolioHeader";
import { ReadingProgress } from "./ScrollReveal";
import "./immortal-case-study.css";
import "./inx-case-study.css";

const preview = "https://inx-tattoo-studio.vercel.app/";

export default function InxCaseStudy() {
  return (
    <>
      <ReadingProgress />
      <a className="skip-link" href="#inx-study">
        Skip to case study
      </a>
      <div id="top">
        <PortfolioHeader />
      </div>
      <a className="case-return" href="/#project-inx">
        Back to selected work
      </a>
      <main id="inx-study" className="inx-study">
        <header>
          <div>
            <p className="inx-label">Redesign preview / Lincoln, UK</p>
            <h1>INX Tattoo Studio</h1>
          </div>
          <p>
            How do you choose between nine artists under one roof? I designed
            this concept around the moment a visitor spots a piece and wants to
            know whose hands made it.
          </p>
        </header>
        <figure className="inx-opening">
          <picture>
            <source
              media="(max-width: 660px)"
              srcSet="/Images/inx/phone.webp"
              width="585"
              height="1266"
            />
            <img
              src="/Images/inx/home.webp"
              width="1440"
              height="900"
              fetchPriority="high"
              alt="INX homepage with a collage of tattooed skin alongside Book Now and Meet the Artists"
            />
          </picture>
          <figcaption>
            <h2>Two ways in</h2>
            <p>
              I borrowed the crowded edges of a studio wall for the opening
              collage. The left side stays clear for two decisions. Returning
              clients can book immediately. First-time visitors can meet the
              artists before choosing a chair.
            </p>
          </figcaption>
        </figure>
        <section className="inx-motion">
          <div>
            <h2>Inside the machine</h2>
            <p>
              As you scroll, the grip separates from the frame and the machine
              comes apart. I used that pause between the studio introduction and
              the portraits to shift the focus from the tool to the people who
              use it.
            </p>
            <a
              href={preview + "#machine"}
              target="_blank"
              rel="noopener noreferrer"
            >
              Try the scroll interaction
            </a>
          </div>
          <video
            controls
            playsInline
            muted
            preload="none"
            poster="/Images/inx/preview.webp"
            width="1280"
            height="672"
            aria-label="Silent walkthrough of the INX desktop and mobile designs, including tattoo machine assembly, artist profiles and gallery"
            src="/Video/inx-feature-loop.mp4"
          />
        </section>
        <section className="inx-artists">
          <picture>
            <source
              media="(max-width: 660px)"
              srcSet="/Images/inx/artist-review.webp"
              width="585"
              height="1310"
            />
            <img
              loading="lazy"
              src="/Images/inx/artists.webp"
              width="1440"
              height="900"
              alt="INX artist directory showing portrait cards, tattoo styles and portfolio links"
            />
          </picture>
          <div>
            <h2>Choosing an artist</h2>
            <p>
              Each portrait sits on a coloured card with the artist’s name and a
              short note on their style. I kept those details in the same place
              on every card so visitors can compare artists as they swipe.
            </p>
            <a
              href={preview + "#artists"}
              target="_blank"
              rel="noopener noreferrer"
            >
              Browse the artists
            </a>
          </div>
        </section>
        <section className="inx-gallery">
          <div>
            <h2>Seeing the scale</h2>
            <p>
              A full back piece reads differently from a small tattoo on a hand.
              I kept the contours of the body in the gallery so visitors can
              judge placement and scale, then open a photograph to study the
              linework.
            </p>
            <a href={preview} target="_blank" rel="noopener noreferrer">
              Visit the redesign preview
            </a>
          </div>
          <picture>
            <source
              media="(max-width: 660px)"
              srcSet="/Images/inx/gallery-phone.webp"
              width="585"
              height="1266"
            />
            <img
              loading="lazy"
              src="/Images/inx/gallery.webp"
              width="1440"
              height="900"
              alt="INX tattoo gallery with a full back piece and smaller tattoos shown in context"
            />
          </picture>
        </section>
      </main>
      <PortfolioFooter />
    </>
  );
}
