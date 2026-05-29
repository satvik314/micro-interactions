import Link from "next/link";

/* The hub. Static (server component) — the only motion here is CSS hover. */

const MODEL = [
  { step: "01 — TRIGGER", title: "What starts it", body: "A user action (tap, hover, scroll) or a system event (data loaded, time elapsed)." },
  { step: "02 — RULES", title: "What can happen", body: "The logic: what's allowed, in what order, and what stays hidden from the user." },
  { step: "03 — FEEDBACK", title: "What you perceive", body: "The visible/audible response that tells you the rules are working. The craft lives here." },
  { step: "04 — LOOPS & MODES", title: "What changes over time", body: "How it behaves on repeat, and any temporary state it enters (e.g. \"loading\")." },
];

const LESSONS = [
  { num: "01", href: "/buttons", title: "Buttons & Click Feedback", desc: "The tactile language of pressing things: depth, ripples, state changes, magnetism, and delight.", count: "8 interactions" },
  { num: "02", href: "/forms", title: "Forms & Inputs", desc: "Affordances that guide typing: floating labels, live validation, strength meters, steppers.", count: "8 interactions" },
  { num: "03", href: "/feedback", title: "Feedback & System Status", desc: "Telling the user what's happening: skeletons, toasts, progress, counters, ratings.", count: "7 interactions" },
  { num: "04", href: "/navigation", title: "Navigation & Content Reveal", desc: "Movement through a page: hover lifts, accordions, animated tabs, scroll cues, zooms.", count: "6 interactions" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="hero__eyebrow">A hands-on learning kit</span>
        <h1>The art of the <span>micro-interaction</span></h1>
        <p>
          Tiny moments — a press, a toggle, a loading state — that make an interface feel
          alive and trustworthy. 29 working examples, each with a real use case and the
          reasoning behind it.
        </p>
      </section>

      <div className="wrap">
        <section className="model" aria-label="The anatomy of a micro-interaction">
          {MODEL.map((m) => (
            <div className="model__card" key={m.step}>
              <div className="model__step">{m.step}</div>
              <h4>{m.title}</h4>
              <p>{m.body}</p>
            </div>
          ))}
        </section>

        <section className="lessons">
          {LESSONS.map((l) => (
            <Link className="lesson" href={l.href} key={l.href}>
              <span className="lesson__arrow">→</span>
              <span className="lesson__num">{l.num}</span>
              <h3>{l.title}</h3>
              <p>{l.desc}</p>
              <span className="lesson__count">{l.count} →</span>
            </Link>
          ))}
        </section>
      </div>

      <footer className="site-footer">
        Built with Next.js — every interaction is a small, readable React component.<br />
        Browse the <code>app/</code> folder to see exactly how each one works.
      </footer>
    </>
  );
}
