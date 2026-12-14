import { featuredProjects } from "../data/projects";
import { useState } from "react";
import PortfolioHeader from "./PortfolioHeader";
import PortfolioFooter from "./PortfolioFooter";

const treatments = [
  {
    name: "Editorial",
    note: "I’d use this for a shop with a story worth slowing down for. The line break gives the second word a little more warmth, like someone holding the door open.",
  },
  {
    name: "Minimalist",
    note: "Imagine standing outside the shop, checking your phone in the sun. I’d put this beside today’s hours. A clear answer and a little space are enough.",
  },
  {
    name: "Neo-brutalist",
    note: "For a shop with hand-painted signs and a loud personality, I’d borrow the weight of the lettering on the window. You should recognise the place before you see the address.",
  },
];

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
              speak that way. Sometimes all three belong on the same site.
            </p>
            <p>
              My test is simple. If I can swap in another company’s name and
              everything still feels right, I haven’t paid enough attention.
            </p>
            <p>
              Take the same two words. Change the type, the space and the
              emphasis. Who do you hear saying them?
            </p>
          </div>
        </section>
        <figure className="type-study">
          <div
            className="type-options"
            role="group"
            aria-label="Choose a typographic treatment"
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
          <div className="specimen" data-style={treatments[active].name}>
            <div key={active}>
              Walk-ins <em>welcome.</em>
            </div>
          </div>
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
