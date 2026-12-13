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
    else if (location.pathname === "/" && !location.hash)
      document.documentElement.dataset.cover = "true";
  }
}

// The destination chooses its own entrance, including on history traversal.
const path = location.pathname.replace(/\/+$/, "");
document.documentElement.dataset.edition = path.startsWith("/poetry/")
  ? "poem"
  : path.startsWith("/work/")
    ? path.slice(6)
    : path === "/about"
      ? "about"
      : path === "/publications"
        ? "credits"
        : "home";
