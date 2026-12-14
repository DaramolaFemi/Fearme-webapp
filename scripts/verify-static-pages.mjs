import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const origin = "https://fearme.xyz";
const sitemap = await readFile(
  new URL("../dist/sitemap.xml", import.meta.url),
  "utf8",
);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => match[1],
);
assert.ok(urls.length > 0, "Sitemap must not be empty");
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URLs");
const requiredPaths = ["/", "/about", "/philosophy", "/reviews", "/publications"];
for (const path of requiredPaths) {
  assert.ok(urls.includes(origin + path), `Missing public page: ${path}`);
}
const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
const exactRoutes = config.rewrites.filter(({ source }) => !source.includes(":"));
assert.deepEqual(
  new Set(exactRoutes.map(({ source }) => origin + source)),
  new Set(urls.filter((url) => url !== origin + "/")),
  "Sitemap and explicit Vercel page rewrites must match",
);
const titles = new Set();
const descriptions = new Set();
for (const url of urls) {
  const parsed = new URL(url);
  assert.equal(parsed.origin, origin, `Non-production sitemap URL: ${url}`);
  assert.ok(!parsed.search && !parsed.hash, `Non-canonical sitemap URL: ${url}`);
  const path = parsed.pathname.replace(/\/$/, "");
  if (path) {
    const rewrite = config.rewrites.find(({ source }) => source === path || (source.endsWith("/:path*") && path.startsWith(source.slice(0, -6))));
    assert.equal(rewrite?.source, path, `Missing or shadowed rewrite: ${path}`);
    assert.equal(rewrite.destination, `${path}/index.html`, `Wrong HTML destination: ${path}`);
  }
  const html = await readFile(
    new URL(`../dist${path}/index.html`, import.meta.url),
    "utf8",
  );
  assert.ok(
    /<main\b[^>]*id="[^"]+"/.test(html),
    `${path}: main content missing`,
  );
  assert.ok(!html.includes('<div id="root"></div>'), `${path}: empty shell`);
  assert.ok(
    !html.includes("Please enable JavaScript"),
    `${path}: JavaScript requirement remains`,
  );
  assert.ok(
    html.includes(`<link rel="canonical" href="${url}" />`),
    `${path}: canonical missing`,
  );
  const description = html.match(
    /<meta\s+name="description"\s+content="([^"]+)"/,
  );
  assert.ok(
    description?.[1].length >= 100,
    `${path}: description is too generic`,
  );
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1].trim();
  assert.ok(title && !titles.has(title), `${path}: missing or duplicate title`);
  titles.add(title);
  assert.ok(!descriptions.has(description[1]), `${path}: duplicate description`);
  descriptions.add(description[1]);
  assert.ok(!/<meta\b[^>]*name="(?:robots|googlebot)"[^>]*content="[^"]*noindex/i.test(html), `${path}: unexpected noindex`);
  const root = html.slice(html.indexOf('<div id="root">'));
  assert.ok(
    !/opacity:0[;"]/.test(root),
    `${path}: invisible prerendered content`,
  );
  if (path.startsWith("/poetry/")) {
    assert.ok(root.includes('class="poem-body"'), `${path}: poem missing`);
    assert.ok(
      root.includes("Back to selected poetry"),
      `${path}: return link missing`,
    );
    assert.ok(
      html.includes('"genre":"Poetry"'),
      `${path}: poetry schema missing`,
    );
  }
}
const home = await readFile(
  new URL("../dist/index.html", import.meta.url),
  "utf8",
);
assert.ok(
  home.includes('"@type":"ProfilePage"'),
  "Homepage profile schema missing",
);
const caseStudy = await readFile(
  new URL("../dist/work/immortal-craft/index.html", import.meta.url),
  "utf8",
);
assert.ok(
  caseStudy.includes('"@type":"Article"'),
  "Case study article schema missing",
);
const poem = await readFile(
  new URL("../dist/poetry/love-letters-to-grief/index.html", import.meta.url),
  "utf8",
);
for (const section of ["I.", "II.", "III.", "IV.", "V."])
  assert.ok(poem.includes(`<p>${section}</p>`));
assert.ok(poem.includes("Isn’t that what friends do?"), "Final stanza missing");
assert.ok(
  poem.includes("love-letters-to-grief.avif"),
  "Letter artwork missing",
);
assert.ok(
  poem.includes('href="/poetry/the-boy-who-writes"'),
  "Previous poem missing",
);
assert.ok(
  poem.includes('href="/poetry/bones-and-flowers"'),
  "Next poem missing",
);
console.log(
  `Verified initial HTML, canonicals, and readable content for ${urls.length} public pages.`,
);
