import { useEffect } from "react";

// One entrance per section. No scroll handler or persistent transform on sticky content.
export default function SectionMotion() {
  useEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Set<Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          const node = entry.target;
          if (
            reduced.matches ||
            entry.boundingClientRect.top < innerHeight * 0.55 ||
            node.contains(document.activeElement) ||
            (node.id && location.hash === "#" + node.id)
          )
            continue;

          const sheet = node.matches(
            "#work, #poetry, .inx-motion, .inx-gallery, .snippz-case-statement, .snippz-case-decisions, .bio-lead + .bio-essay, .off-duty, .philosophy section:nth-of-type(2), .case-section:nth-of-type(2), .letter:nth-of-type(2)",
          );
          const animation = node.animate(
            sheet
              ? [
                  {
                    transform: "translateY(-8px) rotate(3.2deg) scale(0.93)",
                    transformOrigin: "50% 0%",
                  },
                  { transform: "none", transformOrigin: "50% 0%" },
                ]
              : [
                  { opacity: 0.48, transform: "translateY(28px)" },
                  { opacity: 1, transform: "none" },
                ],
            {
              duration: sheet ? 880 : 580,
              easing: "cubic-bezier(.18,.78,.22,1)",
            },
          );
          running.add(animation);
          animation.onfinish = () => running.delete(animation);
        }
      },
      { rootMargin: "0px 0px 0px" },
    );

    function watch() {
      observer.disconnect();
      running.forEach((animation) => animation.cancel());
      running.clear();
      if (reduced.matches) return;
      document
        .querySelectorAll(
          "main > section:not(:first-child, .case-hero, .snippz-case-hero, .bio-lead), .case-section, .voices .letter, .publications-list > article",
        )
        .forEach((node) => {
          if (node.getBoundingClientRect().top >= innerHeight)
            observer.observe(node);
        });
    }
    watch();
    reduced.addEventListener("change", watch);
    return () => {
      observer.disconnect();
      running.forEach((animation) => animation.cancel());
      reduced.removeEventListener("change", watch);
    };
  }, []);
  return null;
}
