import { useRef, useState, type ReactNode } from "react";
import type { Project } from "../data/projects";
import { useLanguage } from "../i18n";

export default function ProjectCarousel({
  projects,
  lab = false,
  children,
}: {
  projects: Project[];
  lab?: boolean;
  children: ReactNode;
}) {
  const { translate } = useLanguage();
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const count = projects.length;

  function select(index: number) {
    const list = track.current;
    if (!list) return;
    const next = (index + count) % count;
    const card = list.children[next] as HTMLElement;
    list.scrollTo({ left: card.offsetLeft });
  }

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
        select(current + (event.key === "ArrowLeft" ? -1 : 1));
      }}
    >
      {count > 1 && (
        <div className="folio-controls">
          <button onClick={() => select(current - 1)}>
            {translate("Previous")}
          </button>
          <div className="folio-index">
            {projects.map((project, i) => (
              <button
                key={project.id}
                aria-label={project.name}
                aria-current={current === i ? "true" : undefined}
                onClick={() => select(i)}
              >
                {String(i + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
          <button onClick={() => select(current + 1)}>
            {translate("Next")}
          </button>
          <span className="reader-only" aria-live="polite">
            {projects[current].name}, {current + 1} / {count}
          </span>
        </div>
      )}
      <div
        className={lab ? "project-lab-grid" : "project-grid"}
        ref={track}
        tabIndex={count > 1 ? 0 : undefined}
        onScroll={({ currentTarget: list }) => {
          const step = (list.children[1] as HTMLElement | undefined)
            ?.offsetLeft;
          if (step)
            setCurrent(
              Math.max(
                0,
                Math.min(count - 1, Math.round(list.scrollLeft / step)),
              ),
            );
        }}
      >
        {children}
      </div>
    </div>
  );
}
