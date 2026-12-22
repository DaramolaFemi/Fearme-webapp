import { expect, test } from "@playwright/test";

for (const [width, resource] of [
  [390, "**/flux-form-feature-poster.webp"],
  [1440, "**/*.woff2"],
] as const) {
  test(`cover waits for slow homepage assets at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    let release!: () => void;
    const held = new Promise<void>((resolve) => {
      release = resolve;
    });
    await page.route(resource, async (route) => {
      await held;
      await route.continue();
    });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const cover = page.locator(".front-cover");
    await expect(cover).toHaveAttribute("style", /--loaded/);
    // Leave the asset pending beyond the former fixed reveal.
    await page.waitForTimeout(1500);
    await expect(cover).toBeVisible();
    await page.mouse.wheel(0, 700);
    await page.waitForTimeout(100);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    release();
    await expect(cover).toBeHidden();
    expect(
      await page.evaluate(
        () =>
          document.fonts.status === "loaded" &&
          Array.from(document.querySelectorAll<HTMLImageElement>('#top img, #work .project[data-offset="0"] .project-visual img')).every(
            (i) => i.complete && i.naturalWidth > 0,
          ),
      ),
    ).toBe(true);
    await page.mouse.wheel(0, 700);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  });
}

test("a failed poster does not block entry", async ({ page }) => {
  await page.route("**/flux-form-feature-poster.webp", (route) =>
    route.abort(),
  );
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".front-cover")).toBeHidden();
  await expect(page.locator(".hero h1")).toBeVisible();
});
