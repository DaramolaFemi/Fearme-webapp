import PortfolioHeader from "./PortfolioHeader";
import PortfolioFooter from "./PortfolioFooter";

type Review = {
  name: string;
  business: string;
  project?: string;
  feedback?: string;
  portrait?: string;
};
const reviews: Review[] = [
  {
    name: "Jae",
    business: "Immortal Craft",
    feedback:
      "Since launch, Jae has seen new faces booking with his barbers. He found the site easy to manage after watching the walkthrough and has already recommended my work to a friend.",
    project: "/work/immortal-craft",
    portrait: "/Images/reviews/jae.webp",
  },
  {
    name: "Megan",
    business: "Union Barbershop",
    feedback:
      "Megan loved the first look at Union’s redesign. She wanted to bring it to the shop’s existing address and give clients a way to book directly from the site.",
    project: "/work/union-barbershop",
    portrait: "/Images/reviews/megan.webp",
  },
  {
    name: "Victoria",
    business: "Livic Studios",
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
            Notes from <em>clients.</em>
          </h1>
        </div>
        {reviews.map(({ name, business, project, portrait, feedback }, i) => (
          <article key={business}>
            <span className="voice-no">0{i + 1}</span>
            <div className="voice-print" aria-hidden="true">
              {portrait ? <img src={portrait} alt="" /> : name[0]}
            </div>
            <div className="voice-copy">
              <h2>{name}</h2>
              <p>{business}</p>
            </div>
            {feedback ? <p className="voice-note">{feedback}</p> : null}
            {project && <a href={project}>Read case study</a>}
          </article>
        ))}
      </main>
      <PortfolioFooter />
    </div>
  );
}
