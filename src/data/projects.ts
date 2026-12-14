export type Project = {
  id: string;
  name: string;
  mobileName?: string;
  subtitle: string;
  category: string;
  type: string;
  statusLabel?: string;
  description: string;
  href: string;
  image: string;
  mobileImage?: string;
  imageSrcSet: string;
  preview?: string;
  previewAutoplay?: boolean;
  caseStudyPath?: string;
  ctaLabel?: string;
  theme: string;
  tags: string[];
};

export const featuredProjects: Project[] = [
  {
    id: "01",
    name: "Flux & Form",
    subtitle: "A studio built in motion.",
    category: "Websites",
    type: "Hair & beauty studio",
    description:
      "An editorial salon experience where motion, image, and type carry the brand from first impression to consultation.",
    href: "https://flow-form-studio.vercel.app/",
    image: "/Images/flux-form-feature-poster.webp",
    imageSrcSet: "/Images/flux-form-feature-poster.webp 1280w",
    preview: "/Video/flux-form-feature-loop.mp4",
    previewAutoplay: true,
    theme: "flux-form",
    tags: ["Next.js", "Responsive design", "Motion system"],
  },
  {
    id: "02",
    name: "Union Barbershop",
    subtitle: "The shop’s character, brought online.",
    category: "Websites",
    type: "Barbershop redesign",
    statusLabel: "Redesign preview",
    description:
      "A redesign for Union Barbershop in Soulard, St. Louis. I rebuilt the experience in Next.js, bringing its photographs, services, falling review stickers, and SQUIRE booking into one distinctive visual system.",
    href: "https://union-barbershop-iota.vercel.app/",
    caseStudyPath: "/work/union-barbershop",
    ctaLabel: "Study",
    image: "/Images/case-studies/union-after-hero.webp",
    imageSrcSet: "/Images/case-studies/union-after-hero.webp 1440w",
    preview: "/Video/union-feature-loop.mp4",
    previewAutoplay: true,
    theme: "union",
    tags: ["Next.js", "TypeScript", "Scroll animation", "UX design"],
  },
  {
    id: "03",
    name: "Tentio",
    subtitle: "Writing, with intention.",
    category: "Web applications",
    type: "Poetry studio",
    description:
      "A poetry studio built around memory, mood, and deliberate language. Designed to help a poem begin somewhere honest instead of somewhere generic.",
    href: "https://tentio.vercel.app/",
    image: "/Images/tentio-dark-desktop.png",
    mobileImage: "/Images/tentio-dark-mobile.png",
    imageSrcSet: "/Images/tentio-dark-desktop.png 1440w",
    theme: "tentio",
    tags: ["Next.js", "TypeScript", "Writing experience"],
  },
  {
    id: "04",
    name: "Snippz",
    subtitle: "Good taste. No rulebook.",
    category: "Websites",
    type: "Barber & beauty redesign",
    statusLabel: "Editorial preview",
    description:
      "A new editorial home for a two-location barber and beauty brand. Real shop photography, location-led services, and old-school discipline meet new-school instinct.",
    href: "https://snippz-barbershop.vercel.app/",
    caseStudyPath: "/work/snippz",
    ctaLabel: "Study",
    image: "/Images/case-studies/snippz/feature-poster.webp",
    imageSrcSet: "/Images/case-studies/snippz/feature-poster.webp 1280w",
    preview: "/Video/snippz-feature-loop.mp4",
    previewAutoplay: true,
    theme: "snippz",
    tags: ["Next.js", "Brand direction", "Editorial UI", "Booksy"],
  },
  {
    id: "05",
    name: "Immortal Craft",
    subtitle: "From brochure site to booking-led experience.",
    category: "Websites",
    type: "Client website",
    description:
      "A full-stack website and custom CMS for Immortal Craft, a barbershop in Southwest Las Vegas. I built the frontend and backend, pairing SQUIRE booking with a content management system that lets the owners update the website without touching code.",
    href: "https://www.immortalcraftbarbers.com/",
    caseStudyPath: "/work/immortal-craft",
    ctaLabel: "Study",
    image: "/Images/case-studies/immortal-redesign-hero.webp",
    imageSrcSet: "/Images/case-studies/immortal-redesign-hero.webp 1600w",
    preview: "/Video/immortal-feature-loop.mp4",
    previewAutoplay: true,
    theme: "immortal",
    tags: ["Next.js", "Client project", "UX writing", "SQUIRE booking"],
  },
];

export const additionalProjects: Project[] = [
  {
    id: "06",
    name: "Gleez",
    subtitle: "More than a cut. A standard.",
    category: "Web applications",
    type: "Barbershop landing page",
    description:
      "A premium barbershop experience brought online, with a refined visual system that guides clients from discovery to booking a chair.",
    href: "https://gleets.vercel.app/",
    image: "/Images/gleez-live-2026-v2-desktop.svg",
    mobileImage: "/Images/gleez-live-2026-v2-mobile.svg",
    imageSrcSet: "/Images/gleez-live-2026-v2-desktop.svg 1440w",
    theme: "gleez",
    tags: ["Next.js", "Booking experience", "Premium UI"],
  },
  {
    id: "07",
    name: "Bouldwood",
    subtitle: "A slower kind of shopping.",
    category: "Websites",
    type: "Furniture showroom",
    description:
      "An editorial furniture storefront, from the first room to the final selection. Product discovery, thoughtful filters, and a persistent shopping bag bring the showroom into the browser.",
    href: "https://bouldwood-showroom.vercel.app/",
    image: "/Images/bouldwood.png",
    imageSrcSet:
      "/Images/optimized/bouldwood-720-84868c30d8.webp 720w, /Images/optimized/bouldwood-1440-27416c792e.webp 1440w",
    theme: "bouldwood",
    tags: ["React", "TypeScript", "E-commerce demo"],
  },

  {
    id: "08",
    name: "Cedius",
    subtitle: "Less chasing numbers. More building a business.",
    category: "Web applications",
    type: "Business management SaaS",
    description:
      "Customers, invoices, expenses, and financial insights in one workspace. Built for small businesses, with team roles and access controls that give each person the right view of the work.",
    href: "",
    image: "/Images/cedius1.jpeg",
    imageSrcSet:
      "/Images/optimized/cedius1-720-7df31b4f2a.webp 720w, /Images/optimized/cedius1-1440-aeb2d84a7f.webp 1440w",
    theme: "cedius",
    tags: ["Next.js", "React", "Prisma", "PostgreSQL"],
  },
  {
    id: "09",
    name: "Zer0 Lane",
    subtitle: "Find your line.",
    category: "Web applications",
    type: "Browser game",
    description:
      "An endless night-driving game built around steering, boost management, close passes, and chasing a personal best.",
    href: "https://neo-game-omega.vercel.app/",
    image: "/Images/zer0-lane-redesign.png",
    preview: "/Video/zer0-lane-gameplay.mp4",
    imageSrcSet:
      "/Images/optimized/zer0-lane-redesign-720-c95ba87b1e.webp 720w, /Images/optimized/zer0-lane-redesign-1440-d96a355bfc.webp 1440w",
    theme: "neon",
    tags: ["Game development", "Interaction design"],
  },
  {
    id: "10",
    name: "Harmattan 9ja Skies",
    mobileName: "Harmattan",
    subtitle: "The skies, closer to home.",
    category: "Web applications",
    type: "Weather application",
    description:
      "A weather app rooted in Nigerian conditions. Forecasts meet ambient sound and a little play, making the weather something you can feel.",
    href: "https://harmattan-skies-over-naija-weather.vercel.app/",
    theme: "weather",
    image: "/Images/harmattan-desktop.png",
    imageSrcSet:
      "/Images/optimized/harmattan-desktop-720-d6058f481b.webp 720w, /Images/optimized/harmattan-desktop-1440-061b47fdae.webp 1440w",
    tags: ["Weather", "Sound design", "Responsive UI"],
  },
];

export const filters = ["All work", "Web applications", "Websites"];
