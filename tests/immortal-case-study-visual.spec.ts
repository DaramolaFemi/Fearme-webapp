import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [390, 1440]) {
  test(`Immortal Craft case study visual QA at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/work/immortal-craft");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText("Before / original homepage")).toBeVisible();
    await expect(page.locator(".case-chapter")).toHaveCount(4);
    expect(
      await page
        .locator(".case-study")
        .evaluate((el) =>
          getComputedStyle(el).getPropertyValue("--case-red").trim(),
        ),
    ).toBe(await page.locator(".case-study").evaluate(el => getComputedStyle(el).getPropertyValue("--accent").trim()));
    await expect(page.locator(".case-study img")).toHaveCount(6);
    await expect(page.locator(".craft-film video")).toHaveAttribute("src", "/Video/immortal-feature-loop.mp4");
    await expect(page.locator(".case-return")).toHaveAttribute("href", "/#project-immortal");
    await expect(
      page.locator(".case-decision-number, .case-result-index"),
    ).toHaveCount(0);
    await page
      .getByRole("link", { name: "Behind the website", exact: true })
      .click();
    await expect(page.locator("#management")).toBeInViewport();
    await expect(
      page.locator(".case-diagnosis-list article > span"),
    ).toHaveCount(0);

    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);

    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    if (width === 390) {
      await expect(page.locator("header.header")).not.toHaveCSS(
        "position",
        "sticky",
      );
      expect(
        await page
          .locator(".case-cinema")
          .evaluate((el) => el.getBoundingClientRect().height),
      ).toBeLessThan(300);
    }

    for (const image of await page.locator("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((node) => (node as HTMLImageElement).naturalWidth),
        )
        .toBeGreaterThan(0);
    }

    await page.screenshot({
      path: `test-results/immortal-case-study-${width}.png`,
      fullPage: true,
    });
  });
}
