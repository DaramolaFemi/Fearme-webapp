import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Project } from "../data/projects";
import { useLanguage } from "../i18n";

type Props = {
  projects: Project[];
  children: (project: Project, offset: number, select: () => void) => ReactNode;
};

export default function ProjectCarousel({ projects, children }: Props) {
  const { translate } = useLanguage();
  const [current, setCurrent] = useState(0);
  const count = projects.length;
  const start = useRef<number | null>(null);
  const dragged = useRef(false);
  const track = useRef<HTMLDivElement>(null);

  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rail = strip.current;
    const selected = rail?.children[current] as HTMLElement | undefined;
    if (!rail || !selected) return;
    function center() {
      if (!rail || !selected) return;
      rail.scrollTo({
        left:
          selected.offsetLeft + (selected.offsetWidth - rail.clientWidth) / 2,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
    const observer = new ResizeObserver(center);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [current]);

  useEffect(() => {
    const area = track.current;
    if (!area || count < 2) return;
    let last = -Infinity;
    let distance = 0;
    let turned = false;

    function swipe(event: WheelEvent) {
      const { deltaX, deltaY, timeStamp } = event;
      if (
        event.ctrlKey ||
        event.metaKey ||
        Math.abs(deltaX) <= Math.abs(deltaY) * 1.25
      )
        return;
      // Consume horizontal gestures only. Momentum belongs to the same turn.
      event.preventDefault();
      if (timeStamp - last > 160) {
        turned = false;
        distance = 0;
      }
      last = timeStamp;
      if (turned) return;
      distance +=
        deltaX *
        (event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? window.innerWidth
            : 1);
      if (Math.abs(distance) < 36) return;
      turned = true;
      if (
        document.activeElement instanceof HTMLAnchorElement &&
        area?.contains(document.activeElement)
      )
        area.focus({ preventScroll: true });
      setCurrent((i) => (i + Math.sign(distance) + count) % count);
    }

    area.addEventListener("wheel", swipe, { passive: false });
    return () => area.removeEventListener("wheel", swipe);
  }, [count]);

  function step(direction: number) {
    setCurrent((i) => (i + direction + count) % count);
  }

  useEffect(() => {
    function followHash() {
      const index = projects.findIndex(
        (p) => location.hash === "#project-" + p.theme,
      );
      if (index >= 0) setCurrent(index);
    }
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, [projects]);

  return (
    <div
      className="folio"
      role="region"
      aria-roledescription="carousel"
      aria-label={translate("Selected work")}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || count < 2) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        if (event.target instanceof HTMLAnchorElement)
          track.current?.focus({ preventScroll: true });
        step(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div
        className="project-grid"
        ref={track}
        tabIndex={count > 1 ? 0 : undefined}
        onPointerDown={(event) => {
          dragged.current = false;
          if (
            !event.isPrimary ||
            event.button !== 0 ||
            count < 2 ||
            !(event.target as Element).closest(".project-visual")
          )
            return;
          start.current = event.clientX;
          (event.target as Element).setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (start.current === null || !event.isPrimary) return;
          const dx = event.clientX - start.current;
          if (Math.abs(dx) > 8) dragged.current = true;
          event.currentTarget.style.setProperty(
            "--pull",
            Math.max(-48, Math.min(48, dx * 0.28)) + "px",
          );
        }}
        onLostPointerCapture={(event) => {
          if (!event.isPrimary) return;
          start.current = null;
          event.currentTarget.style.removeProperty("--pull");
        }}
        onPointerUp={(event) => {
          if (!event.isPrimary || start.current === null) return;
          const dx = event.clientX - start.current;
          if (Math.abs(dx) > 35) step(dx < 0 ? 1 : -1);
        }}
        onClickCapture={(event) => {
          if (dragged.current && event.detail) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        {projects.map((project, i) => {
          // Shortest signed distance around the ring, including the last-to-first turn.
          const half = Math.floor(count / 2);
          const offset = ((i - current + half + count) % count) - half;
          return children(project, offset, () => setCurrent(i));
        })}
      </div>
      {count > 1 && (
        <div className="folio-controls">
          <button
            className="folio-turn"
            aria-label={translate("Previous")}
            onClick={() => step(-1)}
          />
          <div className="folio-index" ref={strip}>
            {projects.map((project, i) => (
              <button
                key={project.id}
                aria-label={project.name}
                aria-current={current === i ? "true" : undefined}
                onClick={() => setCurrent(i)}
              >
                <span aria-hidden="true">
                  <picture>
                    {project.mobileImage && (
                      <source media="(max-width: 600px)" srcSet={project.mobileImage} />
                    )}
                    <img
                      alt=""
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      srcSet={project.imageSrcSet}
                      sizes="76px"
                      src={project.image}
                    />
                  </picture>
                </span>
              </button>
            ))}
          </div>
          <button
            className="folio-turn"
            aria-label={translate("Next")}
            onClick={() => step(1)}
          />
          <span className="reader-only" aria-live="polite">
            {projects[current].name}, {current + 1} / {count}
          </span>
        </div>
      )}
    </div>
  );
}
