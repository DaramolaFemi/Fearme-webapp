import { useEffect, useRef } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import PortfolioFooter from "./PortfolioFooter";

// A single portrait in src/assets/portrait replaces the letterpress artwork.
const [portrait] = Object.values(
  import.meta.glob<string>("../assets/portrait/*.{webp,jpg,jpeg,avif,png}", {
    eager: true,
    import: "default",
  }),
);

function Portrait() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = frame.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let pointer: number | null = null;
    function draw() {
      raf = 0;
      const r = el.getBoundingClientRect();
      const progress = (innerHeight - r.top) / (innerHeight + r.height);
      const x = reduced.matches
        ? 0.64
        : (pointer ?? Math.max(0.14, Math.min(0.86, 1.15 - progress)));
      el.style.setProperty("--scan", (100 * x).toFixed(2) + "%");
      el.style.setProperty(
        "--yaw",
        (pointer === null || reduced.matches ? 0 : (x - 0.5) * 9) + "deg",
      );
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(draw);
    }
    function move(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      pointer = Math.max(0, Math.min(1, (event.clientX - r.left) / r.width));
      schedule();
    }
    function leave() {
      pointer = null;
      schedule();
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    draw();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <figure className="portrait">
      <div
        ref={frame}
        className="portrait-frame"
        role="img"
        aria-label={
          portrait
            ? "Portrait of Daramola Femi"
            : "Femi’s monogram in type and digital halftone"
        }
      >
        {[false, true].map((scan) => (
          <div
            aria-hidden="true"
            key={String(scan)}
            className={scan ? "exposure digital" : "exposure"}
          >
            {portrait ? (
              <img src={portrait} alt="" />
            ) : (
              <>
                <span>
                  F<i>.</i>
                </span>
                <svg viewBox="0 0 400 500" preserveAspectRatio="none">
                  {Array.from({ length: 46 }, (_, n) => (
                    <path
                      key={n}
                      d={`M -10 ${250 + n * 6} C 130 ${550 - n * 3} 250 ${70 + n * 10} 410 ${210 + n * 6}`}
                    />
                  ))}
                </svg>
              </>
            )}
          </div>
        ))}
        <div className="scan-hair" aria-hidden="true" />
        <small aria-hidden="true">DF / 01</small>
      </div>
      <figcaption>
        Daramola Femi <span>Based in Africa</span>
      </figcaption>
    </figure>
  );
}

export default function AboutPage() {
  return (
    <div id="top" lang="en">
      <a className="skip-link" href="#main">
        Skip to about Femi
      </a>
      <header className="header bio-header">
        <a className="wordmark" href="/" aria-label="Femi: home">
          <Logo />
        </a>
        <a href="/#about">Back to portfolio</a>
        <ThemeToggle />
      </header>
      <main id="main" className="bio">
        <section className="bio-lead">
          <div>
            <p className="bio-label">About Femi</p>
            <h1>
              I have a thing
              <br /> for <em>revisions.</em>
            </h1>
            <p>
              I’m Daramola Femi, a software engineer, technical writer and poet.
              Based in Africa, I work with people around the world.
            </p>
          </div>
          <Portrait />
        </section>
        <section className="bio-essay">
          <h2>
            The illusion of <em>perfection.</em>
          </h2>
          <div>
            <p>
              I can spend an unreasonable amount of time on the last word of a
              poem. Sometimes I move it to the next line, read the whole thing
              aloud, then put it right back where it was.
            </p>
            <p>
              I recognise that same impulse when I’m building a website. I’ll
              slow a transition down, try it on a smaller screen and watch where
              my eye goes. Did I give someone enough time to read the thing I
              just asked them to look at?
            </p>
            <p>
              For a long time, I thought that if I kept going, I’d eventually
              arrive at a version I couldn’t improve. I’m still a little
              obsessed with that illusion. It’s how I learnt to pay attention.
            </p>
            <p>
              These days I have a better question for the last revision.{" "}
              <em>Who will feel the difference?</em> If it helps someone find
              their way or lets a line land the way I heard it in my head, I’ll
              make the change. Otherwise, it’s probably time to let the work go.
            </p>
          </div>
        </section>
        <section className="bio-essay">
          <h2>
            What I carry <em>between disciplines.</em>
          </h2>
          <div>
            <p>
              I studied Sociology and Anthropology at Obafemi Awolowo
              University. I still find myself asking what people do when the
              process in front of them doesn’t quite fit their lives.
            </p>
            <p>
              When I built the website for{" "}
              <a href="/work/immortal-craft">Immortal Craft</a>, I had to think
              about two people. A regular might want the first opening with a
              particular barber. A first-time visitor might spend ten minutes
              looking at haircuts before they trust anyone with theirs. Those
              two people need different ways into the same booking system.
            </p>
            <p>
              When I write documentation, I try to sit beside the developer
              whose first request just failed. What did they expect? What does
              the error actually mean? What can they try next?
            </p>
            <p>
              My poem{" "}
              <a href="/poetry/he-took-the-one-i-wed">He Took the One I Wed</a>{" "}
              appeared in <em>Writers Space Africa</em> in 2020. I still write
              about love, loss and the things we struggle to say out loud.
            </p>
            <p>
              Poetry gives me permission to leave some questions unanswered.
              It’s also where I learnt to listen for the moment a sentence has
              said enough. That lesson has probably saved me more lines of code
              than I can count.
            </p>
          </div>
        </section>
        <div className="bio-links">
          <a href="/#work">Selected work</a>
          <a href="/#documentation">Documentation</a>
          <a href="/#poetry">Poetry</a>
          <a href="/#contact">Work with me</a>
        </div>
      </main>
      <PortfolioFooter />
    </div>
  );
}
