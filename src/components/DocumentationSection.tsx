import type { CSSProperties } from "react";
import ScrollReveal from "./ScrollReveal";
import { documentation } from "../data/documentation";
import { useLanguage } from "../i18n";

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
                    {Array.from({ length: 32 }, (_, n) => {
                      const t = n / 31;
                      if (index === 0)
                        return (
                          <path
                            key={n}
                            style={{ "--phase": `${-t * 3}s` } as CSSProperties}
                            d={`M 12 ${38 + 154 * t} C 114 ${38 + 154 * t} 124 ${202 - 174 * t} 210 115 S 324 ${26 + 178 * t} 408 ${26 + 178 * t}`}
                          />
                        );
                      if (index === 1)
                        return (
                          <path
                            key={n}
                            style={{ "--phase": `${-t * 3}s` } as CSSProperties}
                            transform={`translate(210 115) rotate(${n * 2.8})`}
                            d="M -75 -75 H 75 V 75 H -75 Z"
                          />
                        );
                      return (
                        <path
                          key={n}
                          style={{ "--phase": `${-t * 3}s` } as CSSProperties}
                          d={`M 8 ${135 + 76 * t} Q 84 ${135 + 76 * t} 132 ${87 + 119 * t} T 220 ${66 + 90 * t} T 311 ${76 + 103 * t} T 412 ${47 + 79 * t}`}
                        />
                      );
                    })}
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
