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
      viewBox="0 0 120 110"
      aria-hidden="true"
      focusable="false"
    >
      <g className="contact-letter-pendulum">
        <path
          d="M60 10 C58 25 68 39 74 58"
          fill="none"
          stroke="var(--cord-shadow)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M60 10 C58 25 68 39 74 58"
          fill="none"
          stroke="var(--cord-fiber)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M60 10 C58 25 68 39 74 58"
          fill="none"
          stroke="var(--cord-highlight)"
          strokeWidth=".5"
          strokeDasharray=".8 1.9"
          strokeLinecap="round"
        />
        <g className="contact-letter-paper">
          <image
            className="contact-letter-photo"
            href="/Images/contact-envelope.webp"
            x="46"
            y="55"
            width="56"
            height="39"
            preserveAspectRatio="xMidYMin meet"
          />
          <path
            d="M74 55 Q73.1 57 74.2 59"
            fill="none"
            stroke="var(--cord-fiber)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </g>
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M60 10 C51 9 52 3 56 4 C60 5 65 10 60 10 C62 4 69 4 67 8 L60 10"
          stroke="var(--cord-shadow)"
          strokeWidth="2.5"
        />
        <path
          d="M60 10 C51 9 52 3 56 4 C60 5 65 10 60 10 C62 4 69 4 67 8 L60 10"
          stroke="var(--cord-fiber)"
          strokeWidth="1.6"
        />
        <path
          d="M54 5 L55 7 M64 5 L65 7 M59 9 L61 10"
          stroke="var(--cord-highlight)"
          strokeWidth=".65"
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
