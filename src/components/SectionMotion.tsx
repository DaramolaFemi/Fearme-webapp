import { useEffect } from "react";

// Animate the printed elements, leaving section boundaries and anchors fixed.
const titles = [
  ".section-heading h2",
  ".about-inscription h2",
  ".poetry-intro h2",
  ".bio-essay h2",
  ".off-duty h2",
  ".philosophy section h2",
  ".shop-study h3",
  ".letter blockquote",
  ".publications-list h2",
  ".case-study section h2",
  ".snippz-case-study section h2",
];

export default function SectionMotion() {
  useEffect(() => {
    const headings = document.querySelectorAll(titles.join(","));
    const details = document.querySelectorAll(
      ".section-kicker, .section-heading > p, .about-signature, .letter figure, .shop-spread figure, .snippz-section-marker",
    );
    headings.forEach((node) => node.classList.add("ink-rise"));
    details.forEach((node) => node.classList.add("ink-detail"));

    // Browsers without scroll timelines trigger the same poses at entry.
    let observer: IntersectionObserver | undefined;
    if (
      !CSS.supports("animation-timeline: view()") &&
      "IntersectionObserver" in window
    ) {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle(
            "ink-waiting",
            !entry.isIntersecting && entry.boundingClientRect.top > 0,
          );
        }
      });
      headings.forEach((node) => observer?.observe(node));
      details.forEach((node) => observer?.observe(node));
    }
    return () => {
      observer?.disconnect();
      headings.forEach((node) =>
        node.classList.remove("ink-rise", "ink-waiting"),
      );
      details.forEach((node) =>
        node.classList.remove("ink-detail", "ink-waiting"),
      );
    };
  }, []);
  return null;
}
