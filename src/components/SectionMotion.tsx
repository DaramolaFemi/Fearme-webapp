import { useEffect } from "react";

// Mount inside Suspense so the page headings exist before observing them.
export default function SectionMotion() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.cover === "true") root.dataset.cover = "ready";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const markers = document.querySelectorAll(
      "section > .section-kicker, .case-section-heading, .snippz-section-marker, .snippz-case-statement, .interlude",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle(
            "in-print",
            entry.isIntersecting && !reduced.matches,
          );
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    markers.forEach((marker, index) => {
      marker.classList.add(index % 2 ? "print-line" : "print-tiles");
      observer.observe(marker);
    });
    return () => {
      observer.disconnect();
      markers.forEach((marker) =>
        marker.classList.remove("print-line", "print-tiles", "in-print"),
      );
    };
  }, []);
  return null;
}
