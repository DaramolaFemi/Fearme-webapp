import { expect, test } from "@playwright/test";

test("fifth poem appears on the homepage and all eight previous poems remain in the archive", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#poetry");
  const rows = page.locator("#poetry li");
  await expect(rows).toHaveCount(9);
  await expect(rows.nth(4)).toContainText("How to Keep a Woman");
  await expect(rows.nth(4)).toBeVisible();
  await page.getByRole("button", { name: /open the poetry archive/i }).click();
  await expect(page.locator("#poetry li:visible")).toHaveCount(9);
  await expect(rows.locator("h3")).toHaveText([
    "A Boy With A Thousand Smiles", "Love Letters to Grief", "My Empty House", "Dreams",
    "How to Keep a Woman", "He Took the One I Wed", "Good Mo(u)rning.", "A Graveyard for Lovers", "A Minute's Silence",
  ]);
  await rows.nth(4).locator("a").click();
  await expect(page).toHaveURL(/\/poetry\/how-to-keep-a-woman$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("How to Keep a Woman");
  await expect(page.locator(".poem-meta")).toContainText("05 / 09");
  await expect(page.locator(".poem-body p")).toHaveCount(11);
  await expect(page.locator(".poem-body p").last()).toHaveText("He is drying his handkerchief.");
  await expect(page.getByRole("link", { name: "Previous poem" })).toHaveAttribute("href", "/poetry/dreams");
  await expect(page.getByRole("link", { name: "Next poem" })).toHaveAttribute("href", "/poetry/he-took-the-one-i-wed");
});

for (const width of [320, 390, 1440]) {
  test(`night sky is readable, responsive and controllable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/poetry/how-to-keep-a-woman");
    const sky = page.locator(".poem-night-sky");
    await expect(sky).toHaveCount(1);
    await expect(sky).toHaveAttribute("aria-hidden", "true");
    await expect(sky.locator(".poem-falling-star")).toHaveCount(7);
    await expect(sky.locator(".poem-falling-moon")).toHaveCSS("animation-name", "woman-moon-fall");
    await expect(sky.locator(".poem-night-clouds")).toHaveCount(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const toggle = page.getByRole("button", { name: /^(Pause|Resume) motion$/ });
    await toggle.click();
    await expect(sky.locator(".poem-falling-moon")).toHaveCSS("animation-play-state", "paused");
    await toggle.click();
    await expect(sky.locator(".poem-falling-moon")).toHaveCSS("animation-play-state", "running");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(sky.locator(".poem-falling-moon")).toHaveCSS("animation-name", "none");
    await expect(sky.locator(".poem-falling-moon")).toBeVisible();
    await expect(toggle).not.toBeVisible();
    await page.locator(".poem-body p").last().scrollIntoViewIfNeeded();
    await expect(sky).toHaveCSS("position", "fixed");
  });
}
