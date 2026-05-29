"use client";

import { useEffect, useRef, useState } from "react";
import TopNav from "@/components/TopNav";
import DemoCard from "@/components/DemoCard";

/* ── 17 · Skeleton loader ─────────────────────────────────────────── */
function SkeletonLoader() {
  const [loaded, setLoaded] = useState(false);
  const timer = useRef(null);
  useEffect(() => {
    timer.current = setTimeout(() => setLoaded(true), 1500); // initial "fetch"
    return () => clearTimeout(timer.current);
  }, []);
  const reload = () => {
    setLoaded(false);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLoaded(true), 1500);
  };
  return (
    <>
      <div className={"sk-card" + (loaded ? " loaded" : "")}>
        <div className="sk-skeleton">
          <div className="sk-row">
            <div className="sk-avatar shimmer" />
            <div className="sk-lines"><div className="sk-line shimmer" /><div className="sk-line short shimmer" /></div>
          </div>
          <div className="sk-block shimmer" />
        </div>
        <div className="sk-real">
          <div className="sk-row">
            <div className="sk-avatar" style={{ background: "linear-gradient(135deg,var(--accent),var(--accent-2))" }} />
            <div><div className="name">Ada Lovelace</div><div className="meta">Product Designer</div></div>
          </div>
          <p className="body-txt">&quot;Loaded! The layout never jumped — the skeleton reserved the exact space.&quot;</p>
        </div>
      </div>
      <button className="mini-btn ghost" onClick={reload}>Reload content</button>
    </>
  );
}

/* ── 18 · Toast notification ──────────────────────────────────────── */
const TICK = <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6" /></svg>;
const CROSS = <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>;

function Toaster() {
  const [toasts, setToasts] = useState([]);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const startClose = (id) => setToasts((t) => t.map((x) => (x.id === id ? { ...x, leaving: true } : x)));
  const add = (type, text) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, type, text, leaving: false }]);
    timers.current.push(setTimeout(() => startClose(id), 3000));
  };
  const onEnd = (id, e) => {
    if (e.animationName === "toastOut") setToasts((t) => t.filter((x) => x.id !== id));
  };
  return (
    <>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
        <button className="mini-btn" onClick={() => add("success", "Changes saved")}>Save changes</button>
        <button className="mini-btn ghost" onClick={() => add("error", "Could not connect")}>Trigger error</button>
      </div>
      <p className="hint">Toasts stack at the corner and auto-dismiss in 3s.</p>
      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={"toast " + t.type + (t.leaving ? " leaving" : "")} onClick={() => startClose(t.id)} onAnimationEnd={(e) => onEnd(t.id, e)}>
            <span className="dot">{t.type === "success" ? TICK : CROSS}</span>
            <span>{t.text}</span>
            <span className="bar" />
          </div>
        ))}
      </div>
    </>
  );
}

/* ── 19 · Multi-step progress ─────────────────────────────────────── */
function MultiStep() {
  const STEPS = ["Cart", "Shipping", "Payment"];
  const [i, setI] = useState(0);
  return (
    <>
      <div className="steps">
        {STEPS.map((label, n) => (
          <Fragmentish key={label} last={n === STEPS.length - 1} filled={n < i}>
            <div className={"step" + (n < i ? " done" : "") + (n === i ? " active" : "")}>
              <div className="dot">{n < i ? "✓" : n + 1}</div>
              <div className="lbl">{label}</div>
            </div>
          </Fragmentish>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <button className="mini-btn ghost" onClick={() => setI((v) => Math.max(0, v - 1))}>Back</button>
        <button className="mini-btn" onClick={() => setI((v) => Math.min(STEPS.length - 1, v + 1))}>Continue</button>
      </div>
    </>
  );
}
/* renders a step, plus a connector after it unless it's the last */
function Fragmentish({ children, last, filled }) {
  return (
    <>
      {children}
      {!last && <div className={"connector" + (filled ? " filled" : "")} />}
    </>
  );
}

/* ── 20 · Count-up number ─────────────────────────────────────────── */
function CountUp() {
  const TARGET = 12480, DUR = 1600;
  const [val, setVal] = useState(0);
  const raf = useRef(0);
  const run = () => {
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const frame = (now) => {
      const t = Math.min((now - start) / DUR, 1);
      const eased = 1 - Math.pow(1 - t, 3); // cubic ease-out → decelerates
      setVal(Math.round(TARGET * eased));
      if (t < 1) raf.current = requestAnimationFrame(frame);
    };
    raf.current = requestAnimationFrame(frame);
  };
  useEffect(() => {
    run();
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <div className="stat"><div className="num">{val.toLocaleString()}</div><div className="cap">Active users this month</div></div>
      <button className="mini-btn" onClick={run}>Animate count</button>
    </>
  );
}

/* ── 22 · Star rating ─────────────────────────────────────────────── */
function StarRating() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const words = ["", "Poor", "Fair", "Good", "Great", "Excellent"];
  const shown = hover || rating;
  return (
    <>
      <div className="stars" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((v) => (
          <button key={v} className={v <= shown ? "lit" : ""} aria-label={`${v} star${v > 1 ? "s" : ""}`} onMouseEnter={() => setHover(v)} onClick={() => setRating(v)}>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7z" /></svg>
          </button>
        ))}
      </div>
      <p className="stars-out">{rating ? `${rating}/5 — ${words[rating]}` : "Tap to rate"}</p>
    </>
  );
}

/* ── 23 · Success confirmation ────────────────────────────────────── */
function SuccessConfirmation() {
  const [runKey, setRunKey] = useState(0); // bumping the key remounts → replays the draw
  return (
    <>
      <div className="success-wrap go" key={runKey} style={runKey === 0 ? { visibility: "hidden" } : undefined}>
        <svg className="succ-circle" viewBox="0 0 84 84"><circle cx="42" cy="42" r="37" /><path d="M26 43l11 11 21-23" /></svg>
        <span className="succ-msg">Payment received</span>
      </div>
      <button className="mini-btn" onClick={() => setRunKey((k) => k + 1)}>Complete payment</button>
    </>
  );
}

export default function Lesson() {
  return (
    <>
      <TopNav />
      <div className="wrap">
        <header className="lead">
          <div className="lead__kicker">Lesson 03 · 7 interactions</div>
          <h1>Feedback &amp; System Status</h1>
          <p>
            &quot;Visibility of system status&quot; is usability rule #1. When the interface is thinking,
            saving, or progressing, the user should never wonder what&apos;s going on. These patterns
            keep people informed — and patient. Press the buttons to trigger each one.
          </p>
        </header>

        <main className="grid">
          <DemoCard num="17" title="Skeleton loader"
            useCase={<><b>Feeds, dashboards, profile cards</b> — content that arrives from a network request a moment after the page.</>}
            why={<>A skeleton mirrors the final layout&apos;s shape, so the page feels <b>already there, just filling in</b>. It prevents layout shift and feels faster than a blank spinner.</>}>
            <SkeletonLoader />
          </DemoCard>

          <DemoCard num="18" title="Toast notification"
            useCase={<><b>Confirmations and non-blocking errors:</b> &quot;Saved&quot;, &quot;Link copied&quot;, &quot;Couldn&apos;t connect&quot;. Brief, low-priority news.</>}
            why={<>It appears at the screen edge — present but not modal — and the <b>countdown bar</b> shows exactly how long until it leaves.</>}>
            <Toaster />
          </DemoCard>

          <DemoCard num="19" title="Multi-step progress"
            useCase={<><b>Checkout, onboarding, multi-page forms.</b> Anything broken into a sequence of stages.</>}
            why={<>Showing all steps sets expectations. The connector <b>fills</b> as you advance and past steps flip to a checkmark — turning a long task into visible momentum.</>}>
            <MultiStep />
          </DemoCard>

          <DemoCard num="20" title="Count-up number"
            useCase={<><b>Landing-page stats, dashboards, results screens</b> — &quot;12,480 trees planted&quot;, &quot;98% uptime&quot;.</>}
            why={<>A number that rolls up draws the eye. Easing the count to <b>decelerate at the end</b> makes the final figure land with emphasis.</>}>
            <CountUp />
          </DemoCard>

          <DemoCard num="21" title="Tooltip" hint="Hover (or keyboard-focus) each icon."
            useCase={<><b>Icon-only buttons, abbreviations, form-field hints.</b> Explaining the non-obvious on demand.</>}
            why={<>The bubble fades + grows from the trigger so the connection is obvious. Using <code>:focus-within</code> means keyboard users get it too.</>}>
            <div className="tt-row">
              <span className="tt"><span className="trigger" tabIndex={0} aria-label="Info"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 7.5v.01" /></svg></span><span className="bubble" role="tooltip">We never share your email.</span></span>
              <span className="tt"><span className="trigger" tabIndex={0} aria-label="Settings"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></svg></span><span className="bubble" role="tooltip">Open settings</span></span>
              <span className="tt"><span className="trigger" tabIndex={0} aria-label="Help">?</span><span className="bubble" role="tooltip">Tab here with your keyboard too!</span></span>
            </div>
          </DemoCard>

          <DemoCard num="22" title="Star rating"
            useCase={<><b>Reviews, feedback prompts, ratings.</b> The five-star pattern everyone already understands.</>}
            why={<>Stars fill on <b>hover</b> before you commit, so you preview your score risk-free. The bounce makes selecting feel responsive.</>}>
            <StarRating />
          </DemoCard>

          <DemoCard num="23" title="Success confirmation"
            useCase={<><b>Order confirmed, file uploaded, message sent.</b> The satisfying &quot;it worked&quot; moment at the end of a flow.</>}
            why={<>Drawing the circle <b>then</b> the check (a quick one-two beat) mimics a hand-drawn tick — more rewarding, and more final, than an icon that just pops in.</>}>
            <SuccessConfirmation />
          </DemoCard>
        </main>
      </div>
    </>
  );
}
