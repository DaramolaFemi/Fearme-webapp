import Arrow from "./Arrow";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "../i18n";
import "./contact-artwork.css";

function ContactArtwork() {
  return (
    <svg
      className="contact-artwork"
      viewBox="0 0 800 540"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="contact-ink-fade" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="currentColor" stopOpacity=".02" />
          <stop offset=".44" stopColor="currentColor" stopOpacity=".65" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".08" />
        </linearGradient>
      </defs>
      {/* Engraved, interwoven ink contours echo the portfolio's celestial artwork. */}
      <g fill="none" stroke="url(#contact-ink-fade)" strokeWidth=".85">
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d={`M ${-115 + i * 13} ${492 - i * 11} C ${40 + i * 11} ${325 - i * 8}, ${250 - i * 6} ${465 + i * 3}, ${435 - i * 5} ${319 - i * 5} S ${595 + i * 7} ${46 + i * 9}, ${860 + i * 5} ${108 + i * 9}`}
          />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d={`M ${-70 + i * 12} ${570 - i * 9} C ${88 + i * 12} ${424 - i * 6}, ${301 + i * 7} ${553 - i * 9}, ${467 + i * 6} ${396 - i * 7} S ${660 + i * 7} ${199 - i * 6}, 865 ${212 + i * 11}`}
          />
        ))}
      </g>
    </svg>
  );
}

function HangingEnvelope() {
  return (
    <svg
      className="contact-letter"
      viewBox="0 0 120 132"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="contact-paper" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#fffcf3" />
          <stop offset=".58" stopColor="#e8d9bd" />
          <stop offset="1" stopColor="#c9b99a" />
        </linearGradient>
        <linearGradient id="contact-flap" x1="0" x2=".25" y1="0" y2="1">
          <stop stopColor="#faf2df" />
          <stop offset="1" stopColor="#d8c7a8" />
        </linearGradient>
      </defs>
      <g className="contact-letter-pendulum">
        <path
          d="M60 10 C57 26 76 42 74 61"
          fill="none"
          stroke="#584435"
          strokeWidth="3.1"
          strokeLinecap="round"
        />
        <path
          d="M60 10 C57 26 76 42 74 61"
          fill="none"
          stroke="#b5a080"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M60 10 C57 26 76 42 74 61"
          fill="none"
          stroke="#e4d0a8"
          strokeWidth=".75"
          strokeDasharray="1.25 2"
        />
        <g transform="translate(12 0)">
          <g className="contact-letter-paper">
            <path
              d="M59 61 q3 -5 6 0 q-3 4 -6 0Z"
              stroke="#776147"
              strokeWidth="1.4"
              fill="none"
            />
            <rect
              x="20"
              y="63"
              width="84"
              height="54"
              rx="2.2"
              fill="url(#contact-paper)"
              stroke="#9b876c"
              strokeWidth=".65"
            />
            <path
              d="M21 116 L62 87 L103 116"
              fill="#e9dcc1"
              stroke="#aa997e"
              strokeWidth=".65"
              strokeLinejoin="round"
            />
            <path
              d="M21 64 L59.5 95 Q62 97 64.5 95 L103 64Z"
              fill="url(#contact-flap)"
              stroke="#ad9a7c"
              strokeWidth=".65"
              strokeLinejoin="round"
            />
            <path
              d="M25 66 L62 93 L99 66"
              fill="none"
              stroke="#fffaf0"
              strokeOpacity=".7"
              strokeWidth=".65"
            />
            <path
              d="M28 111 H47 M28 113.5 H40"
              stroke="#97866c"
              strokeOpacity=".5"
              strokeWidth=".7"
            />
            <path
              d="M62 89 q4 -1 5.5 2.7 q3 4 -1.5 6 q-3.2 3 -7 -1 q-3 -3 .3 -6Z"
              fill="var(--accent)"
              stroke="#792345"
              strokeWidth=".65"
            />
            <path
              d="M61 92.2 h3.5 m-2.8 0 v3.1 m.2 -1.7 h2.1"
              stroke="#efb9c7"
              strokeWidth=".65"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M61.5 63 C55 57 68 57 62 63"
              fill="none"
              stroke="#9b8060"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M60 10 C49 7 50 1 56 3 C64 5 63 12 60 10 C67 1 75 5 69 10 L60 10"
          stroke="#5d4b37"
          strokeWidth="2.8"
        />
        <path
          d="M60 10 C49 7 50 1 56 3 C64 5 63 12 60 10 C67 1 75 5 69 10 L60 10"
          stroke="#c1a77e"
          strokeWidth="1.65"
        />
        <path
          d="M55 4 L55.5 6 M67 5 L68 7 M60 9 L62 10"
          stroke="#f2dfb6"
          strokeWidth=".7"
        />
      </g>
    </svg>
  );
}

export default function Contact() {
  const { translate } = useLanguage();
  const contactHeadline = translate("Have something");
  const hasLetterAnchor = /g$/i.test(contactHeadline);
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error" | "invalid"
  >("idle");
  const successRegion = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status !== "success") return;
    const region = successRegion.current;
    region?.focus({ preventScroll: true });
    if (region && window.matchMedia("(max-width: 600px)").matches) {
      const bounds = region.getBoundingClientRect();
      if (bounds.bottom > window.innerHeight || bounds.top < 0) {
        region.scrollIntoView({ block: "nearest", behavior: "instant" });
      }
    }
  }, [status]);
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (controller.current || status === "success") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_gotcha") || "")) return;
    if (
      ["name", "email", "message"].some(
        (key) => !String(data.get(key) || "").trim(),
      )
    ) {
      setStatus("invalid");
      return;
    }
    const abort = new AbortController();
    controller.current = abort;
    const timeout = window.setTimeout(() => abort.abort(), 15000);
    setStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/mjgqlpvo", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: abort.signal,
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
      controller.current = null;
    }
  }
  return (
    <section id="contact" className="contact section-pad">
      <ContactArtwork />
      <div className="section-kicker">
        <span>05 / {translate("A conversation")}</span>
        <span>{translate("Good work starts here")}</span>
      </div>
      <div className="contact-grid">
        <div className="contact-intro">
          <h2
            aria-label={`${contactHeadline} ${translate("on your")} ${translate("mind?")}`}
          >
            {hasLetterAnchor ? (
              <>
                {contactHeadline.slice(0, -1)}
                <span className="contact-letter-anchor">
                  {contactHeadline.slice(-1)}
                  <HangingEnvelope />
                </span>
              </>
            ) : (
              contactHeadline
            )}
            <br />
            {translate("on your")} <em>{translate("mind?")}</em>
          </h2>
          <p>
            {translate(
              "A product taking shape. Documentation that needs a clearer voice. An idea you keep coming back to. I’d like to hear it.",
            )}
          </p>
          <a className="email-link" href="mailto:daramola772@gmail.com">
            daramola772@gmail.com
          </a>
        </div>
        <form
          onSubmit={submit}
          onInput={() => {
            if (status === "success" || status === "invalid") setStatus("idle");
          }}
          aria-label={translate("Contact Femi")}
        >
          <div className="form-row">
            <label>
              {translate("Your name")}
              <input
                name="name"
                autoComplete="name"
                placeholder={translate("What should I call you?")}
                required
                maxLength={100}
              />
            </label>
            <label>
              {translate("Email address")}
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
                maxLength={254}
              />
            </label>
          </div>
          <label>
            {translate("A little about your project")}
            <textarea
              name="message"
              placeholder={translate("The idea, the challenge, the ambition…")}
              required
              minLength={10}
              maxLength={5000}
              rows={4}
            />
          </label>
          <div className="honeypot" aria-hidden="true">
            <label>
              {translate("Leave this empty")}
              <input name="_gotcha" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div className="form-bottom">
            <span>
              {translate("Delivered via Formspree.")}
              <br />
              {translate("Your details are used to reply.")}
            </span>
            <button
              className="button"
              disabled={status === "sending" || status === "success"}
            >
              {translate(
                status === "sending"
                  ? "Sending…"
                  : status === "success"
                    ? "Message sent"
                    : "Send a note",
              )}{" "}
              <Arrow />
            </button>
          </div>
          <div
            ref={successRegion}
            className={`form-status ${status === "success" ? "success" : ""}`}
            role="status"
            aria-live="polite"
            aria-atomic="true"
            tabIndex={-1}
          >
            {status === "success" && (
              <>
                <strong>{translate("Message sent to Daramola Femi.")}</strong>
                <p>
                  {translate(
                    "Thank you. I’ve received your note and will get back to you soon.",
                  )}
                </p>
              </>
            )}
          </div>
          {(status === "error" || status === "invalid") && (
            <p className="form-status error" role="alert">
              {translate(
                status === "invalid"
                  ? "Please complete your name, email address, and message."
                  : "Your message could not be sent. Please try again or email me directly.",
              )}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
