import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Project } from "../data/projects";
import { useLanguage } from "../i18n";

type Props = {
  projects: Project[];
  lab?: boolean;
  children: (project: Project, offset: number, select: () => void) => ReactNode;
};

export default function ProjectCarousel({
  projects,
  lab = false,
  children,
}: Props) {
  const { translate } = useLanguage();
  const [current, setCurrent] = useState(0);
  const count = projects.length;
  const start = useRef<number | null>(null);
  const dragged = useRef(false);
  const track = useRef<HTMLDivElement>(null);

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
      aria-label={translate(lab ? "Project Lab" : "Selected work")}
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
        className={lab ? "project-lab-grid" : "project-grid"}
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
          <div className="folio-index">
            {projects.map((project, i) => (
              <button
                key={project.id}
                aria-label={project.name}
                aria-current={current === i ? "true" : undefined}
                onClick={() => setCurrent(i)}
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundImage: `url("${project.image}")` }}
                />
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
