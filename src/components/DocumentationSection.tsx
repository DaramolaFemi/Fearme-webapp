import type { CSSProperties } from "react";
import ScrollReveal from "./ScrollReveal";
import { documentation } from "../data/documentation";
import { useLanguage } from "../i18n";

function Escrow() {
  return (
    <g className="escrow" strokeLinejoin="round">
      {[0, 1].map((side) => (
        <g
          key={side}
          transform={side ? "translate(420) scale(-1 1)" : undefined}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M28 ${94 + i * 10} l37 -21 37 21 -37 21 Z`}
              fill="currentColor"
              fillOpacity=".06"
            />
          ))}
          <path d="M102 115 H210" strokeDasharray="3 6" />
          <circle cx="65" cy="94" r="4" fill="currentColor" />
        </g>
      ))}
      <g className="escrow-core">
        {Array.from({ length: 12 }, (_, n) => (
          <path
            key={n}
            d={`M210 15 L${148 + (124 * n) / 11} 111 L210 80 Z M210 215 L${148 + (124 * n) / 11} 122 L210 155 Z`}
          />
        ))}
        <path
          d="M148 111 210 80 272 111 210 144 Z"
          fill="currentColor"
          fillOpacity=".14"
        />
      </g>
      <circle
        className="escrow-token"
        cx="106"
        cy="115"
        r="5"
        fill="currentColor"
      />
    </g>
  );
}

const romanNumerals = ["I", "II", "III"];

// Opening a later chapter collapses the one above it. Keep the chosen
// heading in view after the browser has completed the native toggle.
function alignChapter(summary: HTMLElement) {
  requestAnimationFrame(() => {
    const chapter = summary.closest("details");
    if (!chapter?.open) return;
    const rect = chapter.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) {
      chapter.scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  });
}

export default function DocumentationSection() {
  const { translate } = useLanguage();
  return (
    <section id="documentation" className="documentation section-pad">
      <div className="section-kicker">
        <span>II / {translate("Documentation")}</span>
        <span>{translate("Systems, made understandable")}</span>
      </div>

      <ScrollReveal className="section-heading documentation-heading">
        <h2>
          <span className="documentation-heading-line documentation-heading-line-primary">
            {translate("I write the map")}
          </span>
          <br className="documentation-heading-break" />
          <span className="documentation-heading-line documentation-heading-line-secondary">
            {translate("behind")} <em>{translate("the machine.")}</em>
          </span>
        </h2>
        <p className="documentation-heading-copy">
          <span className="documentation-heading-copy-desktop">
            {translate(
              "Developer documentation, API references, and technical guides.",
            )}
          </span>
          <span className="documentation-heading-copy-mobile">
            {translate(
              "Developer documentation, API references, and technical guides built to make complex systems easier to use.",
            )}
          </span>
        </p>
      </ScrollReveal>

      <ol className="manual" aria-label={translate("Documentation")}>
        {documentation.map((entry, index) => (
          <li key={entry.id}>
            <details name="manual" open={index === 0}>
              <summary onClick={(event) => alignChapter(event.currentTarget)}>
                <span className="documentation-number">
                  {romanNumerals[index]}
                </span>
                <span>{entry.title}</span>
                <i aria-hidden="true" />
              </summary>
              <div className="manual-sheet">
                <figure aria-hidden="true">
                  <figcaption>
                    Fig. {entry.id} <span>{entry.tags[0]}</span>
                  </figcaption>
                  <svg
                    viewBox="0 0 420 230"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth=".9"
                  >
                    {index === 1 ? (
                      <Escrow />
                    ) : (
                      Array.from({ length: 32 }, (_, n) => {
                        const t = n / 31;
                        if (index === 0)
                          return (
                            <path
                              key={n}
                              style={
                                { "--phase": `${-t * 3}s` } as CSSProperties
                              }
                              d={`M 12 ${38 + 154 * t} C 114 ${38 + 154 * t} 124 ${202 - 174 * t} 210 115 S 324 ${26 + 178 * t} 408 ${26 + 178 * t}`}
                            />
                          );
                        return (
                          <path
                            key={n}
                            style={{ "--phase": `${-t * 3}s` } as CSSProperties}
                            d={`M 8 ${135 + 76 * t} Q 84 ${135 + 76 * t} 132 ${87 + 119 * t} T 220 ${66 + 90 * t} T 311 ${76 + 103 * t} T 412 ${47 + 79 * t}`}
                          />
                        );
                      })
                    )}
                  </svg>
                </figure>
                <div className="manual-notes">
                  <small>{translate(entry.category)}</small>
                  <p>{translate(entry.description)}</p>
                  <div className="manual-topics">{entry.tags.join(" / ")}</div>
                  {entry.href && (
                    <a
                      href={entry.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {translate("Read documentation")}
                      <span className="reader-only"> · {entry.title}</span>
                    </a>
                  )}
                </div>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
