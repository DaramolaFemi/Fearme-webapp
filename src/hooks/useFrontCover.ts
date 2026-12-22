import { useEffect } from "react";

export function useFrontCover() {
  useEffect(() => {
    const root = document.documentElement;
    const cover = document.querySelector<HTMLElement>(".front-cover");
    if (!cover || !root.dataset.cover) return;

    let disposed = false;
    let frame = requestAnimationFrame(async () => {
      const images = Array.from(
        document.querySelectorAll<HTMLImageElement>('#top img, #work .project[data-offset="0"] .project-visual img'),
      );
      // Only the opening artwork and selected project block the cover.
      for (const image of images) image.loading = "eager";

      // Flush layout so FontFaceSet includes the newly mounted homepage.
      root.getBoundingClientRect();
      const assets = [
        document.fonts.ready,
        ...images.map((image) => image.decode()),
      ];
      let settled = 0;
      const advance = () => {
        if (disposed) return;
        settled++;
        cover.style.setProperty(
          "--loaded",
          String(0.1 + (0.8 * settled) / assets.length),
        );
      };

      // A broken asset must not hold the remaining page behind the cover.
      await Promise.all([
        ...assets.map((asset) => asset.then(advance, advance)),
        new Promise((resolve) => setTimeout(resolve, 900)),
      ]);
      if (disposed) return;
      cover.dataset.complete = "true";
      cover.style.setProperty("--loaded", "1");
      await Promise.allSettled(
        cover.getAnimations({ subtree: true })
          .filter((a) => a.effect?.getTiming().iterations !== Infinity)
          .map((a) => a.finished),
      );
      if (!disposed)
        frame = requestAnimationFrame(() => delete root.dataset.cover);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
    };
  }, []);
}
