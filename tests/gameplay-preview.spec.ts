import { test, expect } from "@playwright/test";

const fluxVisual = ".project.flux-form .project-visual";

test("Flux preview autoplays only when its featured card is in view", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const visual = page.locator(fluxVisual);
  const video = visual.locator("video");
  await expect(page.locator(".project-grid video")).toHaveCount(6);
  await expect(video).not.toHaveAttribute("src");
  await visual.scrollIntoViewIfNeeded();
  await expect(video).toHaveClass(/is-playing/);
  await expect(video).toHaveAttribute(
    "src",
    "/Video/flux-form-feature-loop.mp4",
  );
  await expect(video).toHaveAttribute("poster", /flux-form-feature-poster/);
  expect(
    await video.evaluate((el) => ({
      muted: el.muted,
      controls: el.controls,
      inline: el.playsInline,
      loop: el.loop,
    })),
  ).toEqual({ muted: true, controls: false, inline: true, loop: true });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(video).not.toHaveClass(/is-playing/);
});

test("Union preview also stays dormant until its card enters the viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const visual = page.locator(".project.union .project-visual");
  const video = visual.locator("video");
  await expect(video).not.toHaveAttribute("src");
  await page.locator('.folio-index [aria-label="Union Barbershop"]').click();
  await visual.scrollIntoViewIfNeeded();
  await expect(video).toHaveClass(/is-playing/);
  await expect(video).toHaveAttribute("src", "/Video/union-feature-loop.mp4?v=2");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(video).not.toHaveClass(/is-playing/);
});

test("Snippz preview autoplays in view and includes the full 24-second showcase", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const visual = page.locator(".project.snippz .project-visual");
  const video = visual.locator("video");
  await expect(video).not.toHaveAttribute("src");
  await page.locator('.folio-index [aria-label="Snippz"]').click();
  await visual.scrollIntoViewIfNeeded();
  await expect(video).toHaveClass(/is-playing/);
  await expect(video).toHaveAttribute("src", "/Video/snippz-feature-loop.mp4");
  await expect(video).toHaveAttribute("poster", /feature-poster/);
  expect(await video.evaluate((el) => el.duration)).toBeCloseTo(24, 0);
  await page.goto("/work/snippz");
  const caseVideo = page.getByLabel("Snippz responsive website showcase");
  await expect(caseVideo).toBeVisible();
  await expect(caseVideo).toHaveJSProperty("paused", true);
});

for (const width of [390, 1440]) {
  test(`Zer0 Lane plays the full showcase in view at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const visual = page.locator(".project.neon .project-visual");
    const video = visual.locator("video");
    await expect(video).not.toHaveAttribute("src");
    await page.locator('.folio-index [aria-label="Zer0 Lane"]').click();
    await visual.scrollIntoViewIfNeeded();
    await expect(video).toHaveClass(/is-playing/);
    await expect(video).toHaveCSS("object-fit", "contain");
    await expect(video).toHaveAttribute("poster", /zer0-lane-feature-poster/);
    expect(await video.evaluate((el) => el.duration)).toBeCloseTo(24, 1);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(video).not.toHaveClass(/is-playing/);
  });
}

for (const width of [390, 768]) {
  test(`Flux preview plays in view on touch at ${width}px`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      hasTouch: true,
    });
    const page = await context.newPage();
    await page.goto("/");
    const visual = page.locator(fluxVisual);
    const video = visual.locator("video");
    await expect(video).not.toHaveAttribute("src");
    await visual.scrollIntoViewIfNeeded();
    await expect(video).toHaveClass(/is-playing/);
    const box = await visual.boundingBox();
    expect(box!.width / box!.height).toBeGreaterThan(1.4);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(video).not.toHaveClass(/is-playing/);
    await context.close();
  });
}

for (const preference of ["reduced motion", "save data"]) {
  test(`${preference} keeps Flux on its poster without requesting video`, async ({
    page,
  }) => {
    const requests: string[] = [];
    page.on("request", (request) => {
      if (request.url().endsWith(".mp4")) requests.push(request.url());
    });
    if (preference === "reduced motion")
      await page.emulateMedia({ reducedMotion: "reduce" });
    else
      await page.addInitScript(() =>
        Object.defineProperty(navigator, "connection", {
          value: Object.assign(new EventTarget(), { saveData: true }),
        }),
      );
    await page.goto("/");
    const visual = page.locator(fluxVisual);
    await visual.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await expect(visual.locator("video")).not.toHaveAttribute("src");
    await expect(visual.locator("img")).toBeVisible();
    expect(requests).toEqual([]);
  });
}

test("INX loads only when selected and links to the redesign case study", async ({ page }) => {
  await page.goto("/#work");
  const video = page.locator("#project-inx video");
  await expect(video).not.toHaveAttribute("src");
  await page.locator('.folio-index [aria-label="INX Tattoo Studio"]').click();
  await expect(video).toHaveClass(/is-playing/);
  await expect(video).toHaveCSS("object-fit", "contain");
  await page.locator("#project-inx .project-visit").click();
  await expect(page.getByRole("heading", { name: "INX Tattoo Studio" })).toBeVisible();
  await page.getByText("Back to selected work").click();
  await expect(page.locator("#project-inx")).toHaveAttribute("data-offset", "0");
  await page.locator(".work-archive summary").click();
  await expect(page.locator(".work-archive a")).toHaveAttribute("href", "https://gleets.vercel.app/");
});
