import { featuredProjects } from "../data/projects";
import { useState } from "react";
import PortfolioHeader from "./PortfolioHeader";
import PortfolioFooter from "./PortfolioFooter";

const treatments = [
  {
    name: "Editorial",
    note: "I’d give the barber a page of his own. Across the fold, the invitation reads like a headline in the neighbourhood paper.",
  },
  {
    name: "Minimalist",
    note: "If you’re outside on your lunch break, you want two answers. Can I walk in? How late can I leave it? I give those answers the whole window.",
  },
  {
    name: "Neo-brutalist",
    note: "I borrowed the ticket you tear off when you join the queue. The big number, the perforation and the ink you can almost feel tell you exactly how this shop works.",
  },
  {
    name: "Glassmorphism",
    note: "I’d set the invitation low, like lettering on a glass door. The floor softens behind the type, but you can see all the way down the aisle to the last chair.",
  },
];

function ShopWindow({ style }: { style: string }) {
  return (
    <div className="specimen" data-style={style}>
      <div key={style} className="window-art">
        {style === "Editorial" && (
          <small>
            The Chair <span>Vol. 01</span>
          </small>
        )}
        {style === "Minimalist" && (
          <svg
            viewBox="0 0 84 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="32" y="4" width="20" height="8" rx="3" />
            <path d="M42 12v6M23 42V24q0-6 6-6h26q6 0 6 6v18M12 34v13q0 6 6 6h48q6 0 6-6V34M6 33h12m48 0h12M38 53v16m8-16v16M21 75q0-6 21-6t21 6Z" />
            <rect x="18" y="42" width="48" height="11" rx="5" />
          </svg>
        )}
        <div className="window-copy">
          {style === "Glassmorphism" && <small>Barber lounge</small>}
          Walk-ins <em>welcome.</em>
          {style === "Minimalist" && (
            <small>
              Today <span>9 am – 6 pm</span>
            </small>
          )}
        </div>
        {style === "Neo-brutalist" && (
          <>
            <small>
              Take a number <span>First come, first served</span>
            </small>
            <b>
              <small>Ticket</small>07
            </b>
          </>
        )}
        {style === "Editorial" && <small>From the shop floor</small>}
      </div>
    </div>
  );
}

export default function PhilosophyPage() {
  const [active, setActive] = useState(0);
  return (
    <div id="top" lang="en">
      <a className="skip-link" href="#main">
        Skip to philosophy
      </a>
      <PortfolioHeader />
      <main className="philosophy" id="main">
        <div className="essay-opening">
          <p className="bio-label">
            Daramola Femi &nbsp; / &nbsp; Design philosophy
          </p>
          <h1>
            What does it feel like
            <br /> to be <em>on the other&nbsp;side?</em>
          </h1>
          <p>
            Before I draw the first screen, I try to become the person who needs
            it.
          </p>
        </div>
        <section>
          <h2>
            01 <em> / </em> The person
          </h2>
          <div>
            <p>
              Say I’m trying to book a haircut on my lunch break. I’ve never
              been to this shop. I want to see who cuts hair like mine, what it
              costs and whether I can get back to work by two.
            </p>
            <p>
              That little story tells me where to put the price, which
              photographs to ask for and how soon to offer a booking. It also
              tells me when an animation is getting in the way.
            </p>
            <p>
              I start there because the person holding the phone will never see
              the code. They’ll remember how easy it was to find a barber they
              trusted.
            </p>
          </div>
        </section>
        <section>
          <h2>
            02 <em> / </em> The voice
          </h2>
          <div>
            <p>
              I listen for the way an owner talks about their work. I look at
              the lettering over the door, the light in the room, the words they
              use with a regular. Those are the beginnings of a visual identity.
            </p>
            <p>
              I reach for editorial design when a story needs a change of pace.
              I lean on minimalism when someone has a decision to make. And I
              love the bluntness of neo-brutalism when a brand has the nerve to
              speak that way.
            </p>
            <p>
              At Immortal Craft, I wanted you to see the depth of the lounge
              before you read a word. I used editorial type, kept the choices
              few and borrowed a little from glassmorphism. Where the lettering
              meets a busy photograph, a frosted surface gives it a quiet place
              to sit. You still get a sense of the room behind it.
            </p>
            <p>
              My test is simple. If I can swap in another company’s name and
              everything still feels right, I haven’t paid enough attention.
            </p>
            <p>
              Here’s one invitation in four shop windows. Which door would you
              open?
            </p>
          </div>
        </section>
        <figure className="type-study">
          <div
            className="type-options"
            role="group"
            aria-label="Choose a shop window design"
          >
            {treatments.map(({ name }, i) => (
              <button
                key={name}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <ShopWindow style={treatments[active].name} />
          <figcaption aria-live="polite">{treatments[active].note}</figcaption>
        </figure>
        <section>
          <h2>
            03 <em> / </em> The business
          </h2>
          <div>
            <p>
              I want the first screen to feel like walking through the door. All
              three shops need people to book a chair. The first thing I want
              you to notice about each one is different.
            </p>
          </div>
          <div id="shop-identities" className="shop-study">
            <h3>
              Three shops. <em>Three identities.</em>
            </h3>
            <div className="shop-spread">
              {[
                [
                  "immortal",
                  "The room comes first. Fine serif lettering and deep shadows let you look down the length of the lounge.",
                ],
                [
                  "union",
                  "The people come first. Photographs overlap the forest-green storefront lettering like snapshots pinned up by the team.",
                ],
                [
                  "snippz",
                  "The cuts come first. A curved strip of colour and texture runs beneath the wordmark, like a row of mirrors.",
                ],
              ].map(([theme, note]) => {
                const shop = featuredProjects.find(
                  (item) => item.theme === theme,
                );
                return (
                  shop && (
                    <figure key={theme}>
                      <img
                        loading="lazy"
                        src={shop.image}
                        alt={shop.name + " homepage"}
                      />
                      <figcaption>
                        <strong>{shop.name}</strong>
                        <span>{note}</span>
                      </figcaption>
                    </figure>
                  )
                );
              })}
            </div>
          </div>
          <div style={{ gridColumn: "-2 / -1" }}>
            <p>
              An app has a front door too. If I’m designing a dating app, I ask
              what kind of introduction it promises. Are people hoping to meet
              over coffee this afternoon, or would they rather trade a few long
              messages first? A countdown might help one person make a plan and
              make another feel rushed. Even the time I give someone to reply
              says something about the brand.
            </p>
            <p>
              For an inventory tool, I’d spend time at the counter. When someone
              asks, “Do we have one left?”, does the last item on the shelf
              count if a customer has already paid for it? That distinction
              changes the number I put in front of the person making the sale.
            </p>
            <p>
              On Cedius, I had to think about who was looking at the numbers.
              The person chasing an invoice needs the customer’s details and the
              balance due. The owner looking at expenses needs a wider view. The
              way a product respects those roles is part of its identity.
            </p>
          </div>
        </section>
        <section>
          <h2>
            04 <em> / </em> The rhythm
          </h2>
          <div>
            <p>
              Poetry made me particular about where a line ends. A word left on
              its own can carry the whole weight of a stanza. On a small screen,
              the same pause can make a headline sing or leave a price stranded.
            </p>
            <p>
              I set type with the longest name on the team, the smallest phone I
              can test and the actual words a client wants to say. A beautiful
              alphabet still has to earn its place in a sentence.
            </p>
          </div>
        </section>
        <section>
          <h2>
            05 <em> / </em> The last pass
          </h2>
          <div>
            <p>
              I’m fascinated by the illusion of perfection. There’s always
              another detail I could adjust. Engineering has taught me to give
              that instinct a job.
            </p>
            <p>
              I go back through the work with one hand on my phone. I miss a
              field, go back a page, turn motion off. Does the form keep what I
              typed? Can I pick up where I left off?
            </p>
            <p>
              My favourite detail is often the one someone will never have to
              think about.
            </p>
            <a className="essay-link" href="/#work">
              Explore <em>selected work</em>
            </a>
          </div>
        </section>
      </main>
      <PortfolioFooter />
    </div>
  );
}
