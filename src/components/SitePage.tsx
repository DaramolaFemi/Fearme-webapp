import SectionMotion from "./SectionMotion";
import { lazy, Suspense, useEffect } from "react";
import PageBoundary from "./PageBoundary";
import ScrollPositionRestoration from "./ScrollPositionRestoration";
import { poems } from "../data/poetry";

const ReviewsPage = lazy(() => import("./ReviewsPage"));
const PhilosophyPage = lazy(() => import("./PhilosophyPage"));
const AboutPage = lazy(() => import("./AboutPage"));
const App = lazy(() => import("../App"));
const PublicationsPage = lazy(() => import("./PublicationsPage"));
const PoemPage = lazy(() => import("./PoemPage"));
const ImmortalCraftCaseStudy = lazy(() => import("./ImmortalCraftCaseStudy"));

const UnionCaseStudy = lazy(() => import("./UnionCaseStudy"));
const InxCaseStudy = lazy(() => import("./InxCaseStudy"));
const SnippzCaseStudy = lazy(() => import("./SnippzCaseStudy"));

const SITE_ORIGIN = "https://fearme.xyz";

function setMetaContent(selector: string, value: string) {
  document
    .querySelector<HTMLMetaElement>(selector)
    ?.setAttribute("content", value);
}

export default function SitePage() {
  const pathname = window.location.pathname.replace(/[/]+$/, "") || "/";
  const isReviews = pathname === "/reviews";
  const isPhilosophy = pathname === "/philosophy";
  const isAbout = pathname === "/about";
  const isPublications = pathname === "/publications";
  const isPoetry = pathname === "/poetry" || pathname.startsWith("/poetry/");
  const isImmortalCaseStudy = pathname === "/work/immortal-craft";
  const isUnionCaseStudy = pathname === "/work/union-barbershop";
  const isInx = pathname === "/work/inx-tattoo-studio";
  const isSnippzCaseStudy = pathname === "/work/snippz";
  const poem = poems.find((entry) => pathname === `/poetry/${entry.slug}`);

  useEffect(() => {
    // Canonical URLs always point at the public domain, even when a visitor
    // arrives via Vercel's default deployment address.
    const isKnownPage =
      pathname === "/" ||
      isReviews ||
      isPhilosophy ||
      isAbout ||
      isPublications ||
      isImmortalCaseStudy ||
      isInx ||
      isUnionCaseStudy ||
      isSnippzCaseStudy ||
      Boolean(poem);
    const canonicalPath = isKnownPage ? pathname : "/";
    const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;
    document
      .querySelector<HTMLLinkElement>('link[rel="canonical"]')
      ?.setAttribute("href", canonicalUrl);
    setMetaContent('meta[property="og:url"]', canonicalUrl);

    if (!isKnownPage) {
      setMetaContent('meta[name="robots"]', "noindex, follow");
      return;
    }

    setMetaContent(
      'meta[name="robots"]',
      "index, follow, max-image-preview:large",
    );
    const title = isReviews
      ? "Client Testimonials | Daramola Femi"
      : isPhilosophy
        ? "Philosophy | Daramola Femi"
        : isAbout
          ? "About Femi | Daramola Femi"
          : isPublications
            ? "Publications | Daramola Femi"
            : poem
              ? `${poem.title} — Daramola Femi`
              : isInx ? "INX Tattoo Studio Case Study — Daramola Femi"
              : isUnionCaseStudy
                ? "Union Barbershop Case Study — Daramola Femi"
                : isSnippzCaseStudy
                  ? "Snippz Barber & Beauty Case Study — Daramola Femi"
                  : isImmortalCaseStudy
                    ? "Immortal Craft Case Study — Daramola Femi"
                    : "Daramola Femi | Software Engineer, Technical Writer & Poet";
    const description = isReviews
      ? "Read feedback from Jae at Immortal Craft, Megan at Union Barbershop and Victoria at Livic Studios about working with Daramola Femi."
      : isPhilosophy
        ? "Daramola Femi on choosing typography, designing for real people and finding the right visual language for a brand through editorial design, minimalism and neo-brutalism."
        : isAbout
          ? "Daramola Femi on the pursuit of perfection, the habit of revision and the connections between software engineering, technical writing and poetry."
          : isPublications
            ? "Poetry publication credits for Daramola Femi, also published as Femi Daramola and Daramola O. Femi, in The Dark Sire, Writers Space Africa, and Delicacies."
            : poem
              ? poem.seoDescription
              : isInx ? "Explore Daramola Femi’s INX Tattoo Studio redesign for Lincoln, with a scroll-driven tattoo machine, artist profiles and a mobile tattoo gallery."
              : isUnionCaseStudy
                ? "Union Barbershop: an editorial Next.js redesign by Daramola Femi, with expressive typography, photographic layouts, scroll animation, review stickers, and SQUIRE booking."
                : isSnippzCaseStudy
                  ? "Snippz Barber & Beauty: a two-location editorial redesign by Daramola Femi, combining real photography, service discovery, motion, and Booksy booking."
                  : isImmortalCaseStudy
                    ? "Immortal Craft: a barbershop website redesign case study by Daramola Femi."
                    : "Daramola Femi is a software engineer, technical writer, and poet based in Africa. Explore selected software projects, documentation, and poetry.";

    if (
      isReviews ||
      isPhilosophy ||
      isAbout ||
      isInx ||
      isUnionCaseStudy ||
      isSnippzCaseStudy
    ) {
      document.title = title;
      setMetaContent('meta[name="description"]', description);
    }
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);
  }, [
    pathname,
    poem,
    isImmortalCaseStudy,
    isReviews,
    isPhilosophy,
    isAbout,
    isPublications,
    isInx,
    isUnionCaseStudy,
    isSnippzCaseStudy,
  ]);

  return (
    <PageBoundary>
      <ScrollPositionRestoration />
      <Suspense
        fallback={
          <main className="poem-page" role="status">
            Loading…
          </main>
        }
      >
        {isReviews ? (
          <ReviewsPage />
        ) : isPhilosophy ? (
          <PhilosophyPage />
        ) : isAbout ? (
          <AboutPage />
        ) : isPublications ? (
          <PublicationsPage />
        ) : isInx ? (
          <InxCaseStudy />
        ) : isSnippzCaseStudy ? (
          <SnippzCaseStudy />
        ) : isUnionCaseStudy ? (
          <UnionCaseStudy />
        ) : isImmortalCaseStudy ? (
          <ImmortalCraftCaseStudy />
        ) : isPoetry ? (
          <PoemPage poem={poem} />
        ) : (
          <App />
        )}
        <SectionMotion />
      </Suspense>
    </PageBoundary>
  );
}
