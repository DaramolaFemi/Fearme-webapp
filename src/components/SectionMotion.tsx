import { useEffect } from "react";
import "./section-motion.css";


// Use layout coordinates so a panel's rotation never changes its own progress.
function layoutTop(node: HTMLElement) {
  let top = 0;
  for (let el: HTMLElement | null = node; el; el = el.offsetParent as HTMLElement | null)
    top += el.offsetTop;
  return top;
}

export default function SectionMotion() {
  useEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const nodes = document.querySelectorAll<HTMLElement>(
      "main > section:not(:first-child, .case-hero, .snippz-case-hero, .bio-lead), .case-section, .voices .letter, .publications-list > article",
    );
    const hero = document.querySelector<HTMLElement>("#top.hero");
    const visibility = new IntersectionObserver(([entry]) => {
      hero?.classList.toggle("hero-offscreen", !entry.isIntersecting);
    }, { rootMargin: "120px 0px" });
    if (hero) visibility.observe(hero);

    const nearby = new Set<HTMLElement>();
    const lifts = new Set<Animation>();
    let frame = 0;

    function reset(node: HTMLElement) {
      if (!node.classList.contains("turning-sheet")) return;
      node.classList.remove("turning-sheet");
      node.style.removeProperty("--sheet-pose");
      node.style.removeProperty("--sheet-depth");
    }

    function draw() {
      frame = 0;
      const height = window.innerHeight;
      const overlap = Math.min(height * 0.16, 150);
      const angle = Math.min(5, height / window.innerWidth * 6);
      const start = height + overlap;
      const end = height * 0.24;
      const positions = Array.from(nearby, node => ({
        node, y: layoutTop(node) - window.scrollY,
      }));
      for (const { node, y } of positions) {
        if (y <= end || y > start + height * 0.15) {
          reset(node);
          continue;
        }
        const t = Math.min(1, (y - end) / (start - end));
        const bend = t * t * (3 - 2 * t);
        node.style.setProperty("--sheet-pose",
          `translate3d(0,${-overlap * bend}px,0) rotate(${angle * bend}deg) scale(${1 - 0.095 * bend})`);
        node.style.setProperty("--sheet-depth", String(bend * 0.17));
        node.classList.add("turning-sheet");
      }
    }
    function schedule() {
      if (!frame && nearby.size) frame = requestAnimationFrame(draw);
    }
    const sheets = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const node = entry.target as HTMLElement;
        if (entry.isIntersecting) nearby.add(node);
        else {
          nearby.delete(node);
          reset(node);
        }
      }
      schedule();
    }, { rootMargin: "0px 0px 420px" });
    const quiet = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        quiet.unobserve(entry.target);
        if (entry.boundingClientRect.top < innerHeight * 0.55 || entry.target.contains(document.activeElement)) continue;
        const lift = entry.target.animate(
          [{ opacity: 0.55, translate: "0 22px" }, { opacity: 1, translate: "0 0" }],
          { duration: 540, easing: "cubic-bezier(.18,.78,.22,1)" },
        );
        lifts.add(lift);
        lift.onfinish = () => lifts.delete(lift);
      }
    });

    function stop() {
      sheets.disconnect();
      quiet.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      nearby.forEach(reset);
      nearby.clear();
      lifts.forEach(lift => lift.cancel());
      lifts.clear();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
    function start() {
      stop();
      if (reduced.matches) return;
      nodes.forEach(node => {
        if (node.id === "poetry") sheets.observe(node);
        else if (node.id !== "work" && node.getBoundingClientRect().top >= innerHeight) quiet.observe(node);
      });
      if (hero) window.addEventListener("scroll", schedule, { passive: true });
      if (hero) window.addEventListener("resize", schedule);
    }
    start();
    reduced.addEventListener("change", start);
    return () => {
      stop();
      visibility.disconnect();
      hero?.classList.remove("hero-offscreen");
      reduced.removeEventListener("change", start);
    };
  }, []);
  return null;
}
