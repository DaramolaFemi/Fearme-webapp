import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { renderPage } from "../.prerender/entry-prerender.js";

const dist = new URL("../dist/", import.meta.url);
const source = await readFile(new URL("index.html", dist), "utf8");

const publications = JSON.parse(
  await readFile(
    new URL("../src/data/publications.json", import.meta.url),
    "utf8",
  ),
);

const routes = [
  {
    path: "/",
    title: "Daramola Femi | Software Engineer, Technical Writer & Poet",
    description:
      "Daramola Femi is a software engineer, technical writer, and poet based in Africa. Explore his software projects, documentation, and poetry.",
  },
  {
    path: "/reviews",
    title: "Client Testimonials | Daramola Femi",
    description: "Read feedback from Jae at Immortal Craft, Megan at Union Barbershop and Victoria at Livic Studios about working with Daramola Femi.",
  },
  {
    path: "/philosophy",
    title: "Philosophy | Daramola Femi",
    description: "Daramola Femi on choosing typography, designing for real people and finding the right visual language for a brand through editorial design, minimalism and neo-brutalism.",
  },
  {
    path: "/about",
    title: "About Femi | Daramola Femi",
    description: "Daramola Femi on the pursuit of perfection, the habit of revision and the connections between software engineering, technical writing and poetry.",
  },
  {
    path: "/publications",
    title: "Publications | Daramola Femi",
    description:
      "Poetry publication credits for Daramola Femi, also published as Femi Daramola and Daramola O. Femi, in The Dark Sire, Writers Space Africa, and Delicacies.",
  },
  {
    path: "/work/immortal-craft",
    title: "Immortal Craft Case Study — Daramola Femi",
    description:
      "A live client website for Immortal Craft in Las Vegas: design, Next.js development, UX writing, and SQUIRE booking by Daramola Femi.",
  },
  {
    path: "/work/union-barbershop",
    title: "Union Barbershop Case Study — Daramola Femi",
    description:
      "Union Barbershop: an editorial Next.js redesign by Daramola Femi, with expressive typography, photographic layouts, scroll animation, review stickers, and SQUIRE booking.",
  },
  {
    path: "/work/inx-tattoo-studio",
    title: "INX Tattoo Studio Case Study — Daramola Femi",
    description: "Explore Daramola Femi’s INX Tattoo Studio redesign for Lincoln, with a scroll-driven tattoo machine, artist profiles and a mobile tattoo gallery.",
  },
  {
    path: "/work/snippz",
    title: "Snippz Barber & Beauty Case Study — Daramola Femi",
    description:
      "Snippz Barber & Beauty: a two-location editorial redesign by Daramola Femi, combining real photography, service discovery, motion, and Booksy booking.",
  },
  ...[
    {
      slug: "the-boy-who-writes",
      title: "A Boy With A Thousand Smiles",
      year: 2026,
      description:
        "A Boy With A Thousand Smiles, a poem by Daramola Femi about a missing boy and the smiles people remember.",
    },
    {
      slug: "love-letters-to-grief",
      title: "Love Letters to Grief",
      year: 2026,
      description:
        "Love Letters to Grief, a five-part poem by Daramola Femi about separation, handwritten promises, bargaining with loss, and learning to let the gone remain gone.",
    },
    {
      slug: "bones-and-flowers",
      title: "Bones and Flowers",
      year: 2026,
      description:
        "Bones and Flowers, a poem by Daramola Femi about love surviving burial, memory held in the body, and tenderness blooming from death and decay.",
    },
    {
      slug: "dreams",
      title: "Dreams",
      year: 2023,
      description:
        "Dreams, a short poem by Daramola Femi about a child, an unrealised future, and the devastating distance between hope and survival.",
    },
    {
      slug: "how-to-keep-a-woman",
      title: "How to Keep a Woman",
      year: 2026,
      description:
        "How to Keep a Woman, a poem by Daramola Femi on the women a poet writes back to life, the wounds behind his art, and the author left unseen.",
    },
    {
      slug: "he-took-the-one-i-wed",
      title: "He Took the One I Wed",
      year: 2019,
      description:
        "He Took the One I Wed, a dirge by Daramola Femi confronting Death after the loss of a beloved wife, first published in Writers Space Africa.",
    },
    {
      slug: "good-mourning",
      title: "Good Mo(u)rning.",
      year: 2023,
      description:
        "Good Mo(u)rning, a short poem by Daramola Femi in which morning arrives violently and the natural world becomes an unsettling scene of grief.",
    },
    {
      slug: "a-graveyard-for-lovers",
      title: "A Graveyard for Lovers",
      year: 2026,
      description:
        "A Graveyard for Lovers, a poem by Daramola Femi about devotion, mortality, memory, and a love imagined beyond burial and the limits of time.",
    },
    {
      slug: "a-minutes-silence",
      title: "A Minute's Silence",
      year: 2024,
      description:
        "A Minute's Silence, a poem by Daramola Femi remembering lost love, victims of violence, the dead, the disappeared, and the grief carried by the living.",
    },
  ].map(({ slug, title, year, description }) => ({
    path: `/poetry/${slug}`,
    title: `${title} — Daramola Femi`,
    description,
    year,
  })),
];

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}

function replaceRequired(document, pattern, replacement) {
  if (!pattern.test(document))
    throw new Error(`Missing expected SEO template tag: ${pattern}`);
  return document.replace(pattern, replacement);
}

for (const page of routes) {
  const url = `https://fearme.xyz${page.path}`;
  let html = source;
  html = replaceRequired(
    html,
    /<title>[^<]*<\/title>/,
    `<title>${escapeHtml(page.title)}</title>`,
  );
  html = replaceRequired(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
  );
  for (const [key, value] of [
    ["og:title", page.title],
    ["og:description", page.description],
    ["og:url", url],
  ]) {
    const pattern = new RegExp(
      `<meta[^>]+property="${key}"[^>]+content="[^"]*"[^>]*>`,
    );
    html = replaceRequired(
      html,
      pattern,
      `<meta property="${key}" content="${escapeHtml(value)}" />`,
    );
  }
  for (const [key, value] of [
    ["twitter:title", page.title],
    ["twitter:description", page.description],
  ]) {
    const pattern = new RegExp(
      `<meta[^>]+name="${key}"[^>]+content="[^"]*"[^>]*>`,
    );
    html = replaceRequired(
      html,
      pattern,
      `<meta name="${key}" content="${escapeHtml(value)}" />`,
    );
  }
  html = replaceRequired(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`,
  );

  // Reuse the same author identity across the portfolio and each authored work.
  const graphMatch = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  if (!graphMatch) throw new Error("Missing identity structured data");
  const graph = JSON.parse(graphMatch[1]);
  const author = { "@id": "https://fearme.xyz/#person" };
  const isPublications = page.path === "/publications";
  const credits = publications.map((entry) => ({
    "@type": "CreativeWork",
    "@id": `https://fearme.xyz/publications#${entry.id}`,
    name: entry.title,
    // Delicacies is a collection with multiple contributors, not a solo book.
    [entry.kind === "Contributing poet" ? "contributor" : "author"]: author,
    url: entry.poemPath ? `https://fearme.xyz${entry.poemPath}` : entry.url,
    isPartOf:
      entry.kind === "Poem"
        ? { "@type": "CreativeWork", name: entry.publication }
        : undefined,
  }));
  if (page.path === "/" || page.path === "/about") {
    graph["@graph"].push({
      "@type": "ProfilePage",
      "@id": `${url}#profile`,
      url,
      name: page.title,
      description: page.description,
      mainEntity: author,
      isPartOf: { "@id": "https://fearme.xyz/#website" },
      inLanguage: "en",
    });
  } else if (page.path === "/philosophy") {
    graph["@graph"].push({
      "@type": "Article",
      headline: "Design philosophy",
      author,
      url,
      description: page.description,
      inLanguage: "en",
    });
  } else if (isPublications) {
    const stylesheet = (await readdir(new URL("assets/", dist))).find((file) =>
      /^PublicationsPage-.*\.css$/.test(file),
    );
    if (!stylesheet) throw new Error("Missing publications stylesheet");
    html = html.replace(
      "</head>",
      `<link rel="stylesheet" href="/assets/${stylesheet}" /></head>`,
    );
    graph["@graph"].push({
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: page.title,
      description: page.description,
      about: author,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: credits.map((credit, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: credit,
        })),
      },
    });
  } else if (page.path.startsWith("/poetry/")) {
    graph["@graph"].push({
      "@type": "CreativeWork",
      "@id": `${url}#poem`,
      url,
      name: page.title.replace(/ — Daramola Femi$/, ""),
      description: page.description,
      author,
      genre: "Poetry",
      inLanguage: "en",
      dateCreated: String(page.year),
      isPartOf: { "@id": "https://fearme.xyz/#website" },
      ...(page.path === "/poetry/he-took-the-one-i-wed"
        ? {
            isPartOf: {
              "@type": "PublicationIssue",
              name: "Writers Space Africa, November 2020",
              url: publications.find((entry) => entry.id === "wsa").url,
            },
          }
        : {}),
    });
  } else if (
    page.path === "/work/immortal-craft" ||
    page.path === "/work/inx-tattoo-studio" ||
    page.path === "/work/union-barbershop" ||
    page.path === "/work/snippz"
  ) {
    const isInx = page.path === "/work/inx-tattoo-studio";
    const isUnion = page.path === "/work/union-barbershop";
    const isSnippz = page.path === "/work/snippz";
    graph["@graph"].push({
      "@type": "Article",
      "@id": `${url}#case-study`,
      url,
      headline: isInx ? "INX Tattoo Studio redesign case study" : isUnion
        ? "Union Barbershop redesign case study"
        : isSnippz
          ? "Snippz Barber & Beauty redesign case study"
          : "Immortal Craft website case study",
      description: page.description,
      author,
      about: {
        "@type": "WebSite",
        name: isInx ? "INX Tattoo Studio" : isUnion
          ? "Union Barbershop"
          : isSnippz
            ? "Snippz Barber & Beauty"
            : "Immortal Craft Barber Lounge",
        url: isInx ? "https://inx-tattoo-studio.vercel.app/" : isUnion
          ? "https://unionbarbershopstl.com/"
          : isSnippz
            ? "https://snippz.net/"
            : "https://www.immortalcraftbarbers.com/",
      },
      isPartOf: { "@id": "https://fearme.xyz/#website" },
      inLanguage: "en",
    });
  }
  html = html.replace(
    graphMatch[0],
    `<script type="application/ld+json">${JSON.stringify(graph).replaceAll("<", "\\u003c")}</script>`,
  );

  // Replace the root contents only; preserve the existing SEO and security setup.
  const rootStart = html.indexOf('<div id="root">');
  const rootEnd = html.indexOf("<noscript", rootStart);
  if (rootStart < 0 || rootEnd < 0)
    throw new Error("Missing application root template");
  html =
    html.slice(0, rootStart) +
    `<div id="root">${renderPage(page.path)}</div>\n    ` +
    html.slice(rootEnd);
  html = html.replace(/<noscript[\s\S]*?<\/noscript\s*>/, "");
  // Lazy route styles must also be present before JavaScript executes.
  const stylePrefixes =
    page.path === "/"
      ? ["App-"]
      : page.path === "/work/inx-tattoo-studio"
        ? ["immortal-case-study-", "InxCaseStudy-"]
      : page.path === "/work/union-barbershop"
        ? ["immortal-case-study-", "UnionCaseStudy-"]
        : page.path === "/work/snippz"
          ? ["immortal-case-study-", "SnippzCaseStudy-"]
          : page.path === "/work/immortal-craft"
            ? ["immortal-case-study-"]
            : [];
  for (const stylePrefix of stylePrefixes) {
    const stylesheet = (await readdir(new URL("assets/", dist))).find(
      (file) => file.startsWith(stylePrefix) && file.endsWith(".css"),
    );
    if (!stylesheet) throw new Error(`Missing route stylesheet: ${page.path}`);
    html = html.replace(
      "</head>",
      `<link rel="stylesheet" href="/assets/${stylesheet}" /></head>`,
    );
  }

  const destination = join(dist.pathname, page.path, "index.html");
  await mkdir(join(dist.pathname, page.path), { recursive: true });
  await writeFile(destination, html);
}

// Generate the production sitemap from the same routes as the static HTML.
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(({ path }) => `  <url><loc>https://fearme.xyz${path}</loc></url>`),
  "</urlset>",
  "",
].join("\n");
await writeFile(new URL("sitemap.xml", dist), sitemap);

console.log(`Generated ${routes.length} route-specific HTML heads.`);
