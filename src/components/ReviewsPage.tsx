import PortfolioHeader from "./PortfolioHeader";
import PortfolioFooter from "./PortfolioFooter";

type Review = {
  name: string;
  business: string;
  project?: string;
  quote?: string;
  portrait?: string;
};
const reviews: Review[] = [
  {
    name: "Jae",
    business: "Immortal Craft",
    project: "/work/immortal-craft",
    portrait: "/Images/reviews/jae.webp",
  },
  {
    name: "Megan",
    business: "Union Barbershop",
    project: "/work/union-barbershop",
    portrait: "/Images/reviews/megan.webp",
  },
  { name: "Vic", business: "Frosty Foods" },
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
          <p className="bio-label">Client reviews</p>
          <h1>
            In their <em>own words.</em>
          </h1>
        </div>
        {reviews.map(({ name, business, project, portrait, quote }, i) => (
          <article key={business}>
            <span className="voice-no">0{i + 1}</span>
            <div className="voice-print" aria-hidden="true">
              {portrait ? <img src={portrait} alt="" /> : name[0]}
            </div>
            <div className="voice-copy">
              <h2>{name}</h2>
              <p>{business}</p>
              {quote ? (
                <blockquote>{quote}</blockquote>
              ) : (
                <p className="voice-pending">Review text forthcoming.</p>
              )}
            </div>
            {project && <a href={project}>Read case study</a>}
          </article>
        ))}
      </main>
      <PortfolioFooter />
    </div>
  );
}
