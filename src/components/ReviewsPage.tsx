import PortfolioHeader from "./PortfolioHeader";
import PortfolioFooter from "./PortfolioFooter";

const reviews = [
  {
    name: "Jae",
    business: "Immortal Craft",
    moment: "After launch",
    excerpt: "New faces have been booking with my guys",
    note: "Jae told me business was picking up. He’d already recommended me to a friend. Later, when I sent him a walkthrough of the site editor, he logged in and tried it himself.",
    project: "/work/immortal-craft",
    portrait: "/Images/reviews/jae.webp",
  },
  /* Temporarily hidden. Remove this comment wrapper to restore Megan’s review.
  {
    name: "Megan",
    business: "Union Barbershop",
    moment: "First impressions",
    excerpt: "What you did is beautiful",
    note: "Megan asked how to bring the design to Union’s own web address and connect it to the booking system her clients already use.",
    project: "/work/union-barbershop",
    portrait: "/Images/reviews/megan.webp",
  },
  */
  {
    name: "Victoria",
    business: "Livic Studios",
    moment: "Studio visibility",
    excerpt: "The studio has gained more visibility.",
    note: "Victoria told me people had started asking who designed the site. What stood out to her was how much better the photographs looked when she saw them together in the galleries.",
    portrait: "/Images/reviews/victoria.jpeg",
  },
];

function Quotation() {
  return (
    <svg
      className="quotation"
      viewBox="0 0 500 360"
      fill="none"
      aria-hidden="true"
    >
      {[0, 210].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          {Array.from({ length: 34 }, (_, i) => (
            <path
              stroke="currentColor"
              strokeWidth="1.15"
              key={i}
              d={`M${228 - i * 0.5} ${30 + i * 2} C${44 + i * 4} ${77 + i * 2} ${-28 + i * 3} ${309 - i * 5} ${111 + i} ${323 - i * 2} C${244 - i} ${334 - i * 3} ${257 - i} ${155 + i} ${118 + i * 2} ${187 + i * 1.4} Q${129 + i * 2} ${112 + i * 2} ${228 - i * 0.5} ${30 + i * 2}Z`}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Signature() {
  return (
    <svg
      className="ink-signature"
      viewBox="0 0 240 20"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M1 12Q90 -3 238 4Q239 5 237 6Q103 2 4 15Z" />
      <path d="M205 10Q127 8 47 18Q44 19 47 16Q120 5 205 10Z" />
    </svg>
  );
}

export default function ReviewsPage() {
  return (
    <div id="top" lang="en">
      <a className="skip-link" href="#main">
        Skip to client reviews
      </a>
      <PortfolioHeader />
      <main id="main" className="voices">
        <div className="voices-lead">
          <Quotation />
          <p className="bio-label">Testimonials</p>
          <h1>
            Notes from <em>clients.</em>
          </h1>
        </div>
        {reviews.map(
          ({ name, business, moment, excerpt, note, portrait, project }, i) => (
            <article key={business} className="letter">
              <figure>
                <img src={portrait} alt={name} />
                <figcaption>
                  <strong>{name}</strong>
                  {business}
                </figcaption>
              </figure>
              <div>
                <p className="bio-label">
                  0{i + 1} / {moment}
                </p>
                <blockquote>“{excerpt}”</blockquote>
                <p className="letter-note">{note}</p>
                {project && (
                  <a className="essay-link" href={project}>
                    Inside <em>{business}</em>
                    <Signature />
                  </a>
                )}
              </div>
            </article>
          ),
        )}
        <a className="essay-link" href="/#contact">
          Work <em>with me</em>
          <Signature />
        </a>
      </main>
      <PortfolioFooter />
    </div>
  );
}
