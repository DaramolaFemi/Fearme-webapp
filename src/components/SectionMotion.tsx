import { useEffect } from "react";

// Read the section boundary, not the moving content. Each bend unwinds over
// half a viewport and retraces the same path when the reader scrolls back.
export default function SectionMotion() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.cover === "true") root.dataset.cover = "ready";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sections = document.querySelectorAll<HTMLElement>(
      "main > .section-pad:not(.hero), main > .interlude, .case-section, .snippz-case-study > section:not(:first-child)",
    );
    let frame = 0;
    function update() {
      frame = 0;
      const height = window.innerHeight;
      const positions = Array.from(
        sections,
        (section) => section.getBoundingClientRect().top,
      );
      sections.forEach((section, i) => {
        const t = Math.min(
          1,
          Math.max(0, (positions[i] / height - 0.42) / 0.58),
        );
        const bend = t * t * (3 - 2 * t);
        const value = bend.toFixed(3);
        if (section.style.getPropertyValue("--bend") !== value)
          section.style.setProperty("--bend", value);
      });
    }
    function schedule() {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(schedule);
    sections.forEach((section) => {
      section.classList.add("leaf");
      resize.observe(section);
    });
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      sections.forEach((section) => {
        section.classList.remove("leaf");
        section.style.removeProperty("--bend");
      });
    };
  }, []);
  return null;
}
