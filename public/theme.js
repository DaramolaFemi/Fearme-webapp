(() => {
  let saved;
  try {
    saved = localStorage.getItem("femi-theme");
  } catch {
    /* Storage may be disabled. */
  }
  const theme =
    saved === "light" || saved === "dark"
      ? saved
      : matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#201c27" : "#f3f0e8");
})();

// Decide before first paint so returning from a poem never replays the cover.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const internal = document.referrer.startsWith(location.origin + "/");
  const navigation = performance.getEntriesByType("navigation")[0];
  if (navigation?.type === "navigate") {
    if (internal) document.documentElement.dataset.turn = "true";
    else if (location.pathname === "/" && !location.hash) {
      const root = document.documentElement;
      root.dataset.cover = "true";
      // Keep the prerendered page accessible even if the app never mounts.
      setTimeout(() => {
        if (root.dataset.cover === "true") delete root.dataset.cover;
      }, 12000);
    }
  }
}

// The destination chooses its own entrance, including on history traversal.
const path = location.pathname.replace(/\/+$/, "");
document.documentElement.dataset.edition = path === "/poetry" || path.startsWith("/poetry/")
  ? "poem"
  : path.startsWith("/work/")
    ? path.slice(6)
    : path === "/about" || path === "/philosophy"
      ? path.slice(1)
      : path === "/publications"
        ? "credits"
        : "home";

// Remember the outgoing leaf even when the destination comes from the back/forward cache.
window.addEventListener("pagehide", () => {
  try {
    sessionStorage.setItem(
      "femi-leaf",
      JSON.stringify({
        path,
        previous: document
          .querySelector("a[rel=prev]")
          ?.pathname.replace(/\/+$/, ""),
      }),
    );
  } catch {
    /* Storage is optional. */
  }
});
function direction(event) {
  const root = document.documentElement;
  const activation = window.navigation?.activation;
  let last;
  try {
    last = JSON.parse(sessionStorage.getItem("femi-leaf"));
  } catch {
    /* Private browsing */
  }
  const from = activation?.from?.url
    ? new URL(activation.from.url).pathname
    : last?.path || (document.referrer && new URL(document.referrer).pathname);
  const historyBack =
    activation?.navigationType === "traverse" &&
    activation.from?.index > activation.entry?.index;
  const reverse =
    (from?.startsWith("/poetry/") || from === "/poetry") &&
    ((path !== "/poetry" && !path.startsWith("/poetry/")) ||
      historyBack ||
      (activation?.navigationType !== "traverse" && last?.previous === path));
  root.toggleAttribute("data-reverse", Boolean(reverse));
  root.toggleAttribute("data-native", Boolean(event?.viewTransition));
  event?.viewTransition?.ready.catch(() => root.removeAttribute("data-native"));
  if (event && (reverse || activation?.navigationType === "traverse"))
    root.dataset.turn = "true";
}
direction();
window.addEventListener("pagereveal", direction);
window.addEventListener("pageshow", (event) => {
  if (event.persisted && !("onpagereveal" in window)) direction(event);
});
