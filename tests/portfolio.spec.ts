import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`layout and accessibility at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(errors).toEqual([]);
    for (const image of await page.locator("img").all()) {
      // The inactive theme’s planet is loaded but has no layout box.
      if (await image.isVisible()) await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((node) => (node as HTMLImageElement).naturalWidth),
        )
        .toBeGreaterThan(0);
    }
    await page.screenshot({
      path: `test-results/portfolio-${width}.png`,
      fullPage: true,
    });
  });
}
for (const viewport of [
  { width: 390, height: 844 },
  { width: 834, height: 1112 },
  { width: 1440, height: 1000 },
]) {
  test(`reload preserves the current scroll position at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");

    const target = page.locator("#contact");
    await target.scrollIntoViewIfNeeded();

    const before = await page.evaluate(() => window.scrollY);
    expect(before).toBeGreaterThan(0);

    await page.reload();

    await expect
      .poll(() => page.evaluate(() => window.scrollY), { timeout: 3000 })
      .toBeGreaterThan(before - 80);

    const after = await page.evaluate(() => window.scrollY);
    expect(Math.abs(after - before)).toBeLessThan(120);
  });
}

test("project filters and mobile keyboard menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Websites" }).click();
  await expect(page.locator(".project-grid > article")).toHaveCount(6);
  await expect(
    page.getByRole("heading", { name: /Flux & Form/ }),
  ).toBeVisible();
  await page.locator(".folio-index").getByRole("button", { name: "Snippz" }).click();
  await expect(page.getByRole("heading", { name: /Snippz/ })).toBeVisible();
  await page.locator(".folio-index").getByRole("button", { name: "Immortal Craft" }).click();
  await expect(
    page.getByRole("heading", { name: /Immortal Craft/ }),
  ).toBeVisible();
  await page.getByRole("button", { name: "All work" }).click();
  await expect(page.locator("article")).toHaveCount(10);
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("navigation")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Menu" })).toBeFocused();
  await expect(page.getByRole("navigation")).toBeHidden();
});
test("contact handles success and failure without sending messages", async ({
  page,
}) => {
  await page.goto("/");
  let fail = false;
  await page.route("https://formspree.io/**", (route) =>
    route.fulfill({
      status: fail ? 500 : 200,
      contentType: "application/json",
      body: "{}",
    }),
  );
  async function fill() {
    await page.getByLabel("Your name", { exact: true }).fill("Test Visitor");
    await page
      .getByLabel("Email address", { exact: true })
      .fill("test@example.com");
    await page
      .getByLabel("A little about your project")
      .fill("A test project enquiry for validation.");
    await page.getByRole("button", { name: "Send a note" }).click();
  }
  await fill();
  await expect(page.getByRole("status")).toContainText(
    "Message sent to Daramola Femi.",
  );
  await expect(page.getByLabel("Your name", { exact: true })).toHaveValue("");
  await expect(page.getByRole("status")).toContainText(
    "Thank you. I’ve received your note and will get back to you soon.",
  );
  await expect(page.getByRole("status")).toHaveAttribute("aria-live", "polite");
  await expect(page.getByRole("status")).toBeFocused();
  await expect(
    page.getByRole("button", { name: "Message sent", exact: true }),
  ).toBeDisabled();
  await expect(page.getByLabel("Email address", { exact: true })).toHaveValue(
    "",
  );
  await expect(page.getByLabel("A little about your project")).toHaveValue("");
  fail = true;
  await fill();
  await expect(page.getByRole("alert")).toHaveText(
    "Your message could not be sent. Please try again or email me directly.",
  );
  await expect(
    page.getByText("Message sent to Daramola Femi.", { exact: true }),
  ).toHaveCount(0);
  await expect(page.getByLabel("Email address", { exact: true })).toHaveValue(
    "test@example.com",
  );
  await expect(page.getByLabel("A little about your project")).toHaveValue(
    "A test project enquiry for validation.",
  );
  await expect(page.getByLabel("Your name", { exact: true })).toHaveValue(
    "Test Visitor",
  );
});

test("contact and footer use the authored curve in both themes", async ({
  page,
}) => {
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await page.goto("/#contact");

    const curve = page.locator(".footer-curve");
    const path = curve.locator("path[vector-effect]");
    const form = page.locator("#contact form");
    const footer = page.locator(".footer");

    await expect(curve).toBeVisible();
    await expect(path).toBeVisible();
    expect(
      await form.evaluate((el) => getComputedStyle(el).borderTopStyle),
    ).not.toBe("none");
    expect(await footer.evaluate((el) => getComputedStyle(el).display)).toBe(
      "grid",
    );

    const lightStroke = await path.evaluate(
      (el) => getComputedStyle(el).stroke,
    );

    const toggle = page.getByRole("switch", { name: "Dark mode" });
    await toggle.click();

    const darkStroke = await path.evaluate((el) => getComputedStyle(el).stroke);
    expect(darkStroke).not.toBe(lightStroke);

    if (viewport.width <= 600) {
      expect(
        await footer
          .locator(".footer-copyright")
          .evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
      ).toBeGreaterThanOrEqual(13);
    }

    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test("production security headers and assets", async ({ page }) => {
  const failures: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") failures.push(message.text());
  });
  const response = await page.goto("/");
  expect(response?.headers()["content-security-policy"]).toContain(
    "script-src 'self'",
  );
  expect(response?.headers()["x-frame-options"]).toBe("DENY");
  await page.evaluate(() => document.fonts.ready);
  for (const image of await page.locator("img").all()) {
    if (await image.isVisible()) await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((node) => (node as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  expect(
    await page
      .locator("img")
      .evaluateAll((images) =>
        images.every((image) => image.complete && image.naturalWidth > 0),
      ),
  ).toBe(true);
  expect(failures).toEqual([]);
});

for (const width of [390, 1440]) {
  test(`light palette keeps the raspberry paper identity at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await page.goto("/");

    const palette = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement);
      return {
        paper: styles.getPropertyValue("--paper").trim(),
        ink: styles.getPropertyValue("--ink").trim(),
        accent: styles.getPropertyValue("--accent").trim(),
        panel: styles.getPropertyValue("--panel").trim(),
      };
    });

    expect(palette).toEqual({
      paper: "#f7f3eb",
      ink: "#211f20",
      accent: "#c2185b",
      panel: "#eee8df",
    });
  });
}

for (const width of [390, 1440]) {
  test(`dark theme contrast and saved preference at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await page.goto("/");
    const toggle = page.getByRole("switch", { name: "Dark mode" });
    await expect(toggle).toHaveAttribute("aria-checked", "false");
    await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    const darkPalette = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement);
      return {
        paper: styles.getPropertyValue("--paper").trim(),
        ink: styles.getPropertyValue("--ink").trim(),
        accent: styles.getPropertyValue("--accent").trim(),
        panel: styles.getPropertyValue("--panel").trim(),
        nightCyan: styles.getPropertyValue("--night-cyan").trim(),
      };
    });
    expect(darkPalette).toEqual({
      paper: "#041416",
      ink: "#f3eee8",
      accent: "#c2185b",
      panel: "#082226",
      nightCyan: "#6eddd4",
    });

    await page.reload();
    await expect(toggle).toHaveAttribute("aria-checked", "true");
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    const projectCtaRadius = await page
      .locator(".project-visit")
      .first()
      .evaluate((el) => getComputedStyle(el).borderRadius);
    expect(projectCtaRadius).toBe("0px");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    for (const image of await page.locator("img").all()) {
      if (await image.isVisible()) await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((node) => (node as HTMLImageElement).naturalWidth),
        )
        .toBeGreaterThan(0);
    }
    await page.screenshot({
      path: `test-results/portfolio-dark-${width}.png`,
      fullPage: true,
    });
    await toggle.focus();
    await page.keyboard.press("Space");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
}
test("system theme and storage-unavailable fallback", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage disabled");
      },
    });
  });
  await page.goto("/");
  const toggle = page.getByRole("switch", { name: "Dark mode" });
  await expect(toggle).toHaveAttribute("aria-checked", "true");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-checked", "false");
});
test("featured Flux, Immortal case study, and Cedius have correct destinations", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page
      .locator(".project-grid > article")
      .first()
      .getByRole("heading", { level: 3 }),
  ).toContainText("Flux & Form");
  await expect(
    page.getByRole("link", { name: "Visit Flux & Form (opens in a new tab)" }),
  ).toHaveAttribute("href", "https://flow-form-studio.vercel.app/");
  await page.locator(".folio-index").getByRole("button", { name: "Immortal Craft" }).click();
  await expect(
    page.getByRole("link", { name: "Read Immortal Craft case study" }),
  ).toHaveAttribute("href", "/work/immortal-craft");
  await page.locator(".folio-index").getByRole("button", { name: "Cedius" }).click();
  await expect(
    page.getByRole("link", { name: "Request a walkthrough of Cedius" }),
  ).toHaveAttribute("href", "#contact");
  await expect(page.locator(".cedius")).toContainText("not yet hosted");
  await expect(page.getByText("LexDesigns")).toHaveCount(0);
});

test("resume is the PDF and every internal link resolves", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const resumes = page.locator("a[download]");
  await expect(resumes).toHaveCount(2);
  for (const link of await resumes.all()) {
    await expect(link).toHaveAttribute("href", "/Images/CV.pdf");
    await expect(link).toHaveAttribute("download", "Daramola-Femi-CV.pdf");
  }
  const pdf = await request.get("/Images/CV.pdf");
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  for (const href of await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")!))) {
    await expect(page.locator(href)).toHaveCount(1);
  }
  expect(await page.locator("body").innerText()).not.toMatch(
    /[—–✳]|[\u{1F300}-\u{1FAFF}]/u,
  );
});

test("touch layouts use SVG arrows and fields keep readable sizing on focus", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto("/");
  for (const arrow of await page
    .locator(
      ".reading-action .direction-arrow, .form-bottom .direction-arrow",
    )
    .all())
    await expect(arrow).toBeVisible();
  for (const field of await page
    .locator('input:not([name="_gotcha"]), textarea')
    .all()) {
    expect(
      await field.evaluate((element) =>
        parseFloat(getComputedStyle(element).fontSize),
      ),
    ).toBeGreaterThanOrEqual(16);
    await field.focus();
    await expect(field).toBeFocused();
    expect(await page.evaluate(() => window.visualViewport?.scale ?? 1)).toBe(
      1,
    );
  }
  await expect(page.locator(".contact-grid")).toHaveCSS("transform", "none");
  await expect(
    page.locator(".project-grid .weather img"),
  ).toHaveAttribute("src", "/Images/harmattan-desktop.png");
  await context.close();
});
test("desktop project actions use wide buttons and reduced motion stays static", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#poetry svg.direction-arrow")).toHaveCount(0);
  await expect(page.locator("#poetry .poetry-thread").first()).toBeVisible();
  await expect(
    page.locator(".project-visit").first(),
  ).toBeVisible();
  const action = page.locator(".project-visit").first();
  expect(
    await action.evaluate((el) => el.getBoundingClientRect().width),
  ).toBeGreaterThanOrEqual(180);
  expect(
    await page
      .locator(".project-visit")
      .first()
      .evaluate((el) => el.getBoundingClientRect().height),
  ).toBeGreaterThanOrEqual(44);
  await expect(page.locator(".reading-progress")).toBeHidden();
  await expect(page.locator("h1")).toBeVisible();
});

test("navigation is quiet and each project has exactly one CTA", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("#navigation .direction-arrow")).toHaveCount(1);
  await expect(page.locator(".footer .direction-arrow")).toHaveCount(0);
  for (const project of await page.locator("article.project").all()) {
    await expect(project.locator("a")).toHaveCount(1);
    await expect(project.locator("a")).toHaveClass("project-visit");
  }
  await expect(
    page.locator(".project-grid .weather img"),
  ).toHaveAttribute("src", "/Images/harmattan-desktop.png");
  await page.setViewportSize({ width: 390, height: 844 });
  for (const project of await page.locator("article.project").all()) {
    const name = await project.locator(".project-name-desktop").innerText();
    await page.locator(".folio-index").getByRole("button", {name, exact:true}).click();
    await expect(project.locator("a.project-visit")).toBeVisible();
    await expect(project.locator(".project-visit")).not.toBeEmpty();
    await expect(
      project.locator(".project-visit svg.direction-arrow"),
    ).toBeHidden();
  }
  const footer = page.locator(".footer-copyright");
  await footer.scrollIntoViewIfNeeded();
  expect(
    await footer.evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
  ).toBeGreaterThanOrEqual(13);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("tablet actions show their labels and mobile footer keeps the reference rhythm", async ({
  page,
}) => {
  await page.setViewportSize({ width: 834, height: 1194 });
  await page.goto("/");

  await expect(page.locator(".back-to-top")).toHaveCount(0);

  const tabletAction = page.locator(".project-grid > article").first();
  await expect(
    tabletAction.locator(".project-visit"),
  ).toBeVisible();
  await expect(
    tabletAction.locator(".project-visit"),
  ).toHaveText("Visit website");
  await expect(
    tabletAction.locator(".project-visit .direction-arrow"),
  ).toBeHidden();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();

  const footer = page.locator(".footer");
  await footer.scrollIntoViewIfNeeded();

  await expect(footer.locator(".wordmark")).toBeVisible();
  await expect(footer.getByRole("link", { name: "Back to top", exact: true })).toBeVisible();
  await expect(footer.locator(".footer-copyright")).toHaveCSS(
    "white-space",
    "nowrap",
  );
  const icons = footer.locator(".footer-socials a[aria-label] svg");
  await expect(icons).toHaveCount(5);
  await expect(footer.getByRole("link", { name: "Instagram" })).toHaveAttribute(
    "href",
    "https://www.instagram.com/femidarams/",
  );
  const positions = await icons.evaluateAll((nodes) =>
    nodes.map((node) => node.getBoundingClientRect().top),
  );
  expect(new Set(positions).size).toBe(1);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("selected work keeps the featured order and appends the remaining work", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const featured = page.locator(".project-grid > article");
  await expect(featured).toHaveCount(10);
  await expect(featured.locator(".project-name-desktop")).toHaveText([
    "Flux & Form",
    "INX Tattoo Studio",
    "Immortal Craft",
    "Tentio",
    "Snippz",
    "Union Barbershop",
    "Bouldwood", "Cedius", "Zer0 Lane", "Harmattan 9ja Skies",
  ]);
  const plates = await featured.locator(".project-visual").evaluateAll(
    (cards) =>
      cards.map((card) => {
        const rect = card.getBoundingClientRect();
        return { x: rect.x, y: rect.y, width: rect.width };
      }),
  );
  const [lead, inx] = plates;
  const last = plates[plates.length - 1];
  for (const card of plates.slice(1)) {
    expect(card.width).toBeLessThan(lead.width);
  }
  expect(last.x).toBeLessThan(lead.x);
  expect(inx.x).toBeGreaterThan(lead.x);
  expect(last.x + last.width).toBeLessThan(lead.x);
  expect(lead.x + lead.width).toBeLessThan(inx.x);
  await expect(featured.locator(".project-visual:visible")).toHaveCount(3);
  const index = page.locator(".folio-index button[aria-current]").first();
  await page.locator(".folio-controls").getByRole("button", {name:"Next", exact:true}).click();
  await expect(index).toHaveAttribute("aria-label", "INX Tattoo Studio");
  await page.locator(".project-grid").press("ArrowRight");
  await expect(index).toHaveAttribute("aria-label", "Immortal Craft");
  await expect(page.locator(".project-lab, .hero-rule")).toHaveCount(0);
  await expect(page.locator("#project-weather")).toContainText(
    "Harmattan 9ja Skies",
  );

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  const mobileFeatured = page.locator(".project-grid > article");
  await expect(mobileFeatured).toHaveCount(10);
  await expect(mobileFeatured.locator(".project-visual:visible")).toHaveCount(1);
  await expect(page.locator(".folio-index button")).toHaveCount(10);
  await expect(page.locator(".folio-turn")).toHaveText(["", ""]);
  await expect(page.locator(".interlude")).toHaveCSS("border-top-left-radius", "0px");
  await expect(page.locator(".contact")).toHaveCSS("margin-top", "0px");
  await page.locator(".folio-index button").last().click();
  await expect(index).toHaveAttribute("aria-label", "Harmattan 9ja Skies");
  await expect(page.locator("#project-weather .project-visual")).toBeInViewport();
  await expect(page.locator("#project-weather")).toBeVisible();
});

test("documentation and poetry extend the editorial portfolio", async ({
  page,
}) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation");
  for (const section of [
    "Work",
    "Documentation",
    "Poetry",
    "About",
    "Contact",
  ]) {
    await expect(
      navigation.getByRole("link", { name: section, exact: true }),
    ).toHaveAttribute("href", section === "About" ? "/about" : `#${section.toLowerCase()}`);
  }

  await expect(page.locator("#documentation")).toContainText(
    "Cedius Developer Documentation",
  );
  await expect(page.locator("#documentation li")).toHaveCount(3);
  await expect(page.locator("#documentation a")).toHaveCount(3);

  const sectionKickers = await page
    .locator(".section-kicker > span:first-child")
    .allTextContents();
  expect(sectionKickers).toEqual([
    "II / Documentation",
    "The person behind the work",
    "Selected poetry",
    "05 / A conversation",
  ]);
  await expect(page.locator("#documentation .documentation-number")).toHaveText(
    ["I", "II", "III"],
  );
  await expect(page.locator("#poetry .poetry-number")).toHaveCount(0);
});

for (const width of [320, 390, 1440]) {
  test(`poem reading, themes, and direct refresh at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "light" });
    await page.goto("/poetry/the-boy-who-writes");
    await page.reload();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "The Boy Who Writes",
    );
    await expect(page).toHaveTitle("The Boy Who Writes — Daramola Femi");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      "The Boy Who Writes, a poem by Daramola Femi about a young writer caught between poetry, code, survival, memory, and the life he might have lived.",
    );
    await expect(page.locator("main")).toContainText(
      "I buried a boy beneath my keyboard",
    );
    await expect(page.locator("main")).toContainText("Daramola Femi, 2026");
    await expect(
      page.getByRole("link", { name: "First published on GitHub, 2026." }),
    ).toHaveAttribute("href", "https://github.com/DaramolaFemi/Poetry");
    await expect(
      page.getByRole("link", { name: "Back to selected poetry" }),
    ).toHaveAttribute("href", "/#poetry");
    await expect(page.getByRole("link", { name: /Previous poem/ })).toHaveCount(
      0,
    );
    expect(await page.locator(".poem-body p").first().textContent()).toBe(
      "I buried a boy beneath my keyboard,\nbut every night he returns smelling of moonlight.",
    );
    const poemBodySize = await page
      .locator(".poem-body")
      .evaluate((el) => Number.parseFloat(getComputedStyle(el).fontSize));
    expect(poemBodySize).toBeGreaterThanOrEqual(16);
    expect(poemBodySize).toBeLessThanOrEqual(19);

    const poemTitleSize = await page
      .locator(".poem-page h1")
      .evaluate((el) => Number.parseFloat(getComputedStyle(el).fontSize));
    expect(poemTitleSize).toBeLessThanOrEqual(width <= 390 ? 51 : 68);
    for (const theme of ["light", "dark"]) {
      await page.emulateMedia({ colorScheme: theme === "dark" ? "dark" : "light" });
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
    await page.getByRole("link", { name: "Next poem" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Love Letters to Grief",
    );
    await page.goto("/poetry/a-graveyard-for-lovers");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "A Graveyard for Lovers",
    );
    await expect(page.locator(".poem-body")).toContainText("Anike.");
    await expect(page.locator(".poem-body")).toContainText("Anike mi.");
    await expect(page.locator(".poem-body p").last()).toHaveText(
      "I will wait for you\nwhere time is buried\nand silence snores.",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
}

test("Bones and Flowers uses the reusable restrained poem atmosphere", async ({
  page,
}) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
    await page.goto("/poetry/bones-and-flowers");

    const atmosphere = page.locator(".poem-atmosphere-bone-botanical");
    await expect(atmosphere).toHaveCount(1);
    await expect(atmosphere.locator(".poem-atmosphere-scene")).toHaveCount(2);
    await expect(
      atmosphere.locator(".poem-atmosphere-art-left"),
    ).toHaveAttribute("src", "/Images/poetry/bones-and-flowers-ribcage.png");
    await expect(
      atmosphere.locator(".poem-atmosphere-art-right"),
    ).toHaveAttribute("src", "/Images/poetry/bones-and-flowers-hand.png");
    await expect(atmosphere.locator(".poem-petal")).toHaveCount(5);
    await expect(atmosphere.locator(".poem-petal").first()).toHaveCSS(
      "animation-name",
      "none",
    );

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Bones and Flowers",
    );
    await expect(page.locator(".poem-body")).toContainText(
      "My bones keep your name",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }

  await page.goto("/poetry/dreams");
  await expect(page.locator(".poem-atmosphere")).toHaveCount(0);
});

test("Bones and Flowers petal motion stays sparse when motion is allowed", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({
    reducedMotion: "no-preference",
    colorScheme: "dark",
  });
  await page.goto("/poetry/bones-and-flowers");

  const petals = page.locator(".poem-petal");
  await expect(petals).toHaveCount(5);
  await expect(petals.first()).toHaveCSS("animation-name", "poem-petal-drift");
});

test("poem metadata, final navigation, and missing poem", async ({ page }) => {
  await page.goto("/poetry/he-took-the-one-i-wed");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "He Took the One I Wed",
  );
  await expect(page.locator(".poem-meta")).toContainText("Dirge");
  await expect(page.locator("main")).toContainText(
    "First published in WSA Magazine, November 2020.",
  );
  await page.goto("/poetry/a-minutes-silence");
  await expect(page.getByRole("link", { name: /Next poem/ })).toHaveCount(0);
  await page.goto("/poetry/missing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Poem not found",
  );
  await page.getByRole("link", { name: "Back to selected poetry" }).click();
  await expect(page).toHaveTitle(
    "Daramola Femi | Software Engineer, Technical Writer & Poet",
  );
  await expect(page.locator("#poetry")).toBeVisible();
});

test("desktop CV action is text-led and intentionally compact", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/#about");
  await page.getByRole("switch", { name: "Dark mode" }).click();

  const cv = page.locator("#about a[download]");
  await expect(cv.locator("svg.direction-arrow")).toHaveCount(0);
  await expect(cv.locator(".experience-download-cue")).toBeVisible();
  await expect(cv).toContainText("PDF / download");

  const width = await cv.evaluate((el) => el.getBoundingClientRect().width);
  expect(width).toBeLessThanOrEqual(350.5);
});

for (const width of [390,1440]) {
  test(`illustrated documentation index at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:844});
    await page.emulateMedia({colorScheme:"dark",reducedMotion:"reduce"});
    await page.goto("/#documentation");
    const chapters = page.locator(".manual details");
    await expect(chapters).toHaveCount(3);
    for (const [i,slug] of ["erc20-escrow-smart-contract-docs","cedius-developer-docs","harmattan-developer-product-guide"].entries()) {
      const chapter=chapters.nth(i);
      if (i) await chapter.locator("summary").click();
      await expect(page.locator(".manual [open]")).toHaveCount(1);
      await expect(chapter.locator("summary")).toBeInViewport();
      await expect(chapter.locator("svg")).toBeVisible();
      await expect(chapter.locator("a")).toHaveAttribute("href",`https://daramolafemi.github.io/${slug}/`);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  });
}
test("the profile opens from the homepage and links back to poetry",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/#about");
  await expect(page.locator(".footer-directory")).toHaveCount(0);
  await page.locator(".bio-more").click();
  await expect(page.locator(".bio")).toContainText("Based in Africa");
  await expect(page.locator(".portrait-frame")).toBeVisible();
  await expect(page.locator(".portrait-frame img").first()).toHaveAttribute("src", /femi.*webp/);
  await expect(page.locator(".off-duty img")).toHaveCount(2);
  await expect(page.locator(".off-duty video")).toHaveJSProperty("paused", true);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href","https://fearme.xyz/about");
  await expect(page.locator("html")).toHaveAttribute("data-edition","about");
  await page.reload();
  await page.locator('.bio-links a[href="/#poetry"]').click();
  await expect(page.locator("#poetry")).toBeInViewport();
});

test("eight published poems link to reading pages", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#poetry li")).toHaveCount(8);
  await expect(page.locator("#poetry .poetry-thread")).toHaveCount(8);
  await expect(page.locator("#poetry svg.direction-arrow")).toHaveCount(0);
  await expect(page.locator("#poetry .poetry-row")).toHaveCount(8);
  await expect(page.locator("#poetry h3")).toHaveText([
    "The Boy Who Writes",
    "Love Letters to Grief",
    "Bones and Flowers",
    "Dreams",
    "He Took the One I Wed",
    "Good Mo(u)rning.",
    "A Graveyard for Lovers",
    "A Minute's Silence",
  ]);
  for (const link of await page.locator("#poetry .poetry-row").all()) {
    await expect(link).toHaveAttribute("href", /^\/poetry\//);
    await expect(link).not.toHaveAttribute("target", "_blank");
  }
});

for (const width of [390, 1440]) {
  test(`return links land at poetry at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    for (const name of ["Selected poetry", "Back to selected poetry"]) {
      await page.goto("/poetry/the-boy-who-writes");
      await page.getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(/\/#poetry$/);
      await page.evaluate(() => document.fonts.ready);
      await expect
        .poll(() =>
          page
            .locator("#poetry")
            .evaluate((el) => Math.round(el.getBoundingClientRect().top)),
        )
        .toBeGreaterThanOrEqual(0);
      await expect
        .poll(() =>
          page
            .locator("#poetry")
            .evaluate((el) => Math.round(el.getBoundingClientRect().top)),
        )
        .toBeLessThanOrEqual(100);
      await expect(page.locator("#poetry h2")).toBeInViewport();
      const link = page.locator("#poetry .poetry-row").first();
      await expect(link).toHaveAttribute("aria-label", /^Read /);
      await expect(link).toHaveAttribute("href", /^\/poetry\//);
      expect(
        await link.evaluate((el) => el.getBoundingClientRect().height),
      ).toBeGreaterThanOrEqual(44);
      await expect(link.locator(".poetry-thread")).toBeVisible();
    }
  });
}

test("a failed page download offers recovery", async ({ page }) => {
  await page.route("**/assets/App-*.js", (route) => route.abort());
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "This page could not load." }),
  ).toBeVisible();
  await page.unroute("**/assets/App-*.js");
  await page.getByRole("button", { name: "Reload page" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Code with intent.",
  );
});

test("poetry uses the authored thread on desktop and mobile", async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#poetry");
    const action = page.locator("#poetry .poetry-row").first();
    await action.scrollIntoViewIfNeeded();
    await expect(action.locator(".poetry-thread")).toBeVisible();
    await expect(action.locator("svg.direction-arrow")).toHaveCount(0);
    expect(await action.innerText()).not.toMatch(
      /[↗←→]|[\u{1F300}-\u{1FAFF}]/u,
    );
  }
});

test("Immortal Craft case study preserves the portfolio identity and transformation story", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/work/immortal-craft");
  await expect(page).toHaveTitle("Immortal Craft Case Study — Daramola Femi");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Immortal Craft",
  );
  await expect(page.getByText("Before / original homepage")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Visit the live website", exact: true }),
  ).toHaveAttribute("href", "https://www.immortalcraftbarbers.com/");
  await expect(page.locator(".case-chapter")).toHaveCount(4);
  await expect(page.locator("#management-title")).toBeAttached();
  await expect(
    page.locator('img[src="/Images/case-studies/immortal-before-hero.webp"]'),
  ).toBeVisible();
  await expect(
    page.locator('img[src="/Images/case-studies/immortal-after-hero.webp"]'),
  ).toBeVisible();
  for (const image of await page.locator(".case-study img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((node) => (node as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: "test-results/immortal-case-study-1440.png",
    fullPage: true,
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  for (const image of await page.locator(".case-study img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((node) => (node as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: "test-results/immortal-case-study-390.png",
    fullPage: true,
  });
});

test("poem ambience respects mute and the book turns back", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/poetry/the-boy-who-writes");
  const sound = page.getByRole("button", { name: "Poem sound" });
  await expect(sound).toBeVisible();
  if ((await sound.getAttribute("aria-pressed")) === "false") await sound.click();
  await expect(sound).toHaveAttribute("aria-pressed", "true");
  await sound.click();
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await page.locator('a[rel="next"]').click();
  await expect(page.locator("html")).not.toHaveAttribute("data-reverse");
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await page.locator('a[rel="prev"]').click();
  await expect(page.locator("html")).toHaveAttribute("data-reverse");
  await page.goBack();
  await expect(page.locator("html")).toHaveAttribute("data-reverse");
  await page.locator(".poem-back").click();
  await expect(page.locator("html")).toHaveAttribute("data-reverse");
  await expect(page.locator("#poetry")).toBeInViewport();
});

test("About navigation opens the profile directly from home and poetry", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const url of ["/", "/poetry/the-boy-who-writes"]) {
    await page.goto(url);
    const link = page.locator('nav.nav a[href="/about"]');
    await link.click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator(".bio-lead")).toBeInViewport();
  }
});

test("the profile menu opens Philosophy and the type study works on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 355, height: 780 });
  await page.goto("/about");
  await page.locator(".menu-toggle").click();
  await page.locator('#navigation a[href="/philosophy"]').click();
  await expect(page.locator(".philosophy h1")).toBeVisible();
  for (const name of ["Minimalist", "Neo-brutalist", "Glassmorphism", "Editorial"]) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect(page.locator(".specimen")).toHaveAttribute("data-style", name);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("phone hero contains the planet and documentation scrolls without masking text", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference", colorScheme: "dark" });
  await page.goto("/#top");
  await expect(page.locator("#work .section-kicker")).toHaveCount(0);
  for (const width of [320, 355, 390, 430]) {
    await page.setViewportSize({ width, height: 820 });
    const planet = page.locator(".hero-planet-dark");
    await expect(planet).toBeVisible();
    expect(await planet.evaluate((el) =>
      el.getBoundingClientRect().bottom <= el.closest(".hero")!.getBoundingClientRect().bottom
    )).toBe(true);
  }
  const heading = page.locator(".documentation-heading");
  for (const top of [620, 210, 560]) {
    await page.locator("#documentation").evaluate((el, offset) =>
      window.scrollBy({top: el.getBoundingClientRect().top - offset, behavior: "instant"}), top);
    await expect(heading).toHaveCSS("clip-path", "none");
  }
  await expect(heading).toHaveCSS("opacity", "1");
});

test("horizontal trackpad swipes turn one card per gesture and preserve vertical scrolling",async({page})=>{
 await page.setViewportSize({width:1440,height:900});
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/#work");
 const track=page.locator(".project-grid");
 await track.scrollIntoViewIfNeeded();
 const selected=page.locator(".folio-index [aria-current]");
 const wheel=(x:number,y:number)=>track.evaluate((el,[deltaX,deltaY])=>el.dispatchEvent(new WheelEvent("wheel",{deltaX,deltaY,bubbles:true,cancelable:true})),[x,y]);
 expect(await wheel(4,80)).toBe(true);
 await track.evaluate(el=>[58,64,35,17,4].forEach(deltaX=>el.dispatchEvent(new WheelEvent("wheel",{deltaX,cancelable:true}))));
 await expect(selected).toHaveAttribute("aria-label","INX Tattoo Studio");
 await page.waitForTimeout(220);
 expect(await wheel(-68,3)).toBe(false);
 await expect(selected).toHaveAttribute("aria-label","Flux & Form");
});
