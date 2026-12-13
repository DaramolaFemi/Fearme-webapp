import { useEffect, useRef, useState } from "react";
import PortfolioHeader from "./PortfolioHeader";
import PortfolioFooter from "./PortfolioFooter";

import portrait from "../assets/portrait/femi.webp";

function OffDuty() {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = film.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (
          !matchMedia("(prefers-reduced-motion: reduce)").matches &&
          !video.dataset.paused
        )
          void video.play().catch(() => {});
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="off-duty" aria-label="Off the clock">
      <div>
        <h2>
          Off the <em>clock.</em>
        </h2>
        <img
          src="/off-duty/day.webp"
          alt="Femi in a flat cap, relaxing by the window"
          loading="lazy"
          width="1086"
          height="1448"
        />
      </div>
      <button
        type="button"
        aria-label={playing ? "Pause clip" : "Play clip"}
        onClick={() => {
          const video = film.current!;
          if (video.paused) {
            delete video.dataset.paused;
            void video.play().catch(() => {});
          } else {
            video.dataset.paused = "true";
            video.pause();
          }
        }}
      >
        <video
          ref={film}
          src="/off-duty/motion.mp4"
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="Femi waving on the court"
        />
        <span>{playing ? "Pause" : "Play"} / 00:05</span>
      </button>
      <img
        src="/off-duty/night.webp"
        alt="Femi in mirrored sunglasses under violet light"
        loading="lazy"
        width="1440"
        height="1800"
      />
    </section>
  );
}

function Portrait() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = frame.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const touch = matchMedia("(hover: none)");
    let raf = 0;
    let pointer: number | null = null;
    function draw() {
      raf = 0;
      const r = el.getBoundingClientRect();
      const progress = (innerHeight - r.top) / (innerHeight + r.height);
      const x = reduced.matches
        ? 1
        : (pointer ??
          (touch.matches
            ? Math.max(0.35, Math.min(1, 1.55 - progress * 1.5))
            : 1));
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
        aria-label="Portrait of Daramola Femi"
      >
        {[false, true].map((scan) => (
          <div
            aria-hidden="true"
            key={String(scan)}
            className={scan ? "exposure digital" : "exposure"}
          >
            <img src={portrait} alt="" />
            {scan && (
              <svg viewBox="0 0 1024 1280">
                <g strokeWidth="2.5">
                  <circle cx="642" cy="547" r="44" strokeDasharray="55 7 3 4" />
                  <circle cx="642" cy="547" r="31" strokeDasharray="2 5" />
                  <path d="M580 547h39m46 0h149l91-91h119M642 488v35m0 48v30M760 583h78l112-112h74M559 753l63-63h92l113-113V316l80-80h117M587 990l100-100v-80l96-96h241M699 938V819l91-91h234" />
                  <circle cx="559" cy="753" r="6" />
                  <circle cx="587" cy="990" r="6" />
                </g>
              </svg>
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
      <PortfolioHeader />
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
        <a className="essay-link" href="/philosophy">Read my <em>design philosophy</em></a>
        <OffDuty />
        <nav className="bio-links" aria-label="Explore the portfolio">
          {[
            ["Selected work", "/#work"],
            ["Documentation", "/#documentation"],
            ["Poetry", "/#poetry"],
            ["Work with me", "/#contact"],
          ].map(([label, href], i) => (
            <a key={href} href={href}><small aria-hidden="true">0{i + 1}</small>{label}</a>
          ))}
        </nav>
      </main>
      <PortfolioFooter />
    </div>
  );
}
