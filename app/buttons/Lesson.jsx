"use client";

import { useEffect, useRef, useState } from "react";
import TopNav from "@/components/TopNav";
import DemoCard from "@/components/DemoCard";

/* ── 02 · Material ripple ─────────────────────────────────────────── */
function Ripple() {
  const [ripples, setRipples] = useState([]);
  const onClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const id = Date.now() + Math.random();
    setRipples((r) => [
      ...r,
      { id, size, x: e.clientX - rect.left - size / 2, y: e.clientY - rect.top - size / 2 },
    ]);
  };
  return (
    <button className="btn-ripple" onClick={onClick}>
      Submit
      {ripples.map((r) => (
        <span
          key={r.id}
          className="ripple"
          style={{ width: r.size, height: r.size, left: r.x, top: r.y }}
          onAnimationEnd={() => setRipples((rr) => rr.filter((x) => x.id !== r.id))}
        />
      ))}
    </button>
  );
}

/* ── 03 · Stateful submit (idle → loading → success) ──────────────── */
function StatefulSubmit() {
  const [status, setStatus] = useState("idle"); // idle | loading | done
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []); // cleanup
  const onClick = () => {
    if (status !== "idle") return;
    setStatus("loading");
    timers.current.push(
      setTimeout(() => {
        setStatus("done");
        timers.current.push(setTimeout(() => setStatus("idle"), 1600));
      }, 1400)
    );
  };
  const cls = "btn-state" + (status === "loading" ? " is-loading" : "") + (status === "done" ? " is-done" : "");
  return (
    <button className={cls} onClick={onClick}>
      <span className="s-idle">Place order</span>
      <span className="s-load"><span className="spinner" /></span>
      <span className="s-done">
        <svg className="check-svg" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6" /></svg>
      </span>
    </button>
  );
}

/* ── 04 · Magnetic pull ───────────────────────────────────────────── */
function Magnetic() {
  const ref = useRef(null);
  const STRENGTH = 0.4;
  const onMove = (e) => {
    const b = ref.current.getBoundingClientRect();
    const x = e.clientX - (b.left + b.width / 2);
    const y = e.clientY - (b.top + b.height / 2);
    ref.current.style.transform = `translate(${x * STRENGTH}px, ${y * STRENGTH}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div className="magnet-zone" onMouseMove={onMove} onMouseLeave={onLeave}>
      <button className="btn-magnet" ref={ref}>Get started</button>
    </div>
  );
}

/* ── 05 · Like burst ──────────────────────────────────────────────── */
function LikeBurst() {
  const [liked, setLiked] = useState(false);
  const [parts, setParts] = useState([]);
  const onClick = () => {
    const next = !liked;
    setLiked(next);
    if (!next) return; // only celebrate on "like"
    const ps = Array.from({ length: 10 }, (_, i) => {
      const a = (Math.PI * 2 * i) / 10;
      const d = 34 + Math.random() * 16;
      return { id: Date.now() + i, dx: Math.cos(a) * d + "px", dy: Math.sin(a) * d + "px", c: i % 2 ? "var(--accent-2)" : "var(--accent)" };
    });
    setParts(ps);
  };
  return (
    <>
      <div className="like-wrap">
        <button className={"btn-like" + (liked ? " liked" : "")} aria-pressed={liked} aria-label="Like" onClick={onClick}>
          <svg viewBox="0 0 24 24"><path className="heart-path" d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2 4.8 5.4 4.8c2 0 3.3 1.1 4.1 2.3l.5.8.5-.8c.8-1.2 2.1-2.3 4.1-2.3 3.4 0 5 3.6 3.4 6.9C19.5 16.4 12 21 12 21z" /></svg>
        </button>
        {parts.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={{ "--dx": p.dx, "--dy": p.dy, background: p.c }}
            onAnimationEnd={() => setParts((cur) => cur.filter((x) => x.id !== p.id))}
          />
        ))}
      </div>
      <span className="like-count">{128 + (liked ? 1 : 0)} likes</span>
    </>
  );
}

/* ── 06 · Copy to clipboard ───────────────────────────────────────── */
function CopyButton() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  const CODE = "SAVE20-WELCOME";
  useEffect(() => () => clearTimeout(timer.current), []);
  const onClick = async () => {
    try { await navigator.clipboard.writeText(CODE); } catch (e) { /* sandbox may block */ }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div className="copy-field">
      <code>{CODE}</code>
      <button className={"btn-copy" + (copied ? " copied" : "")} onClick={onClick}>
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}

/* ── 08 · Hamburger → X morph ─────────────────────────────────────── */
function Hamburger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className={"btn-burger" + (open ? " open" : "")} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="bars"><span /><span /><span /></span>
      </button>
      <span className="burger-label">{open ? "Menu open" : "Menu closed"}</span>
    </>
  );
}

export default function Lesson() {
  return (
    <>
      <TopNav />
      <div className="wrap">
        <header className="lead">
          <div className="lead__kicker">Lesson 01 · 8 interactions</div>
          <h1>Buttons &amp; Click Feedback</h1>
          <p>
            A button is a promise that something will happen. These interactions make that
            promise feel physical — responding the instant a finger lands, confirming the
            result, and adding small moments of delight. Hover, click, and toggle everything below.
          </p>
        </header>

        <main className="grid">
          <DemoCard num="01" title="Tactile press" hint="Click and hold — it sinks like a real key."
            useCase={<>Primary actions on <b>checkout, pricing, and CTA buttons</b> where you want a confident, physical &quot;I pressed it&quot; feeling.</>}
            why={<>A hard bottom shadow implies depth; on <code>:active</code> the button drops <b>into</b> that shadow. The short 120ms timing keeps it feeling instant.</>}>
            <button className="btn-tactile">Add to cart</button>
          </DemoCard>

          <DemoCard num="02" title="Material ripple" hint="The ripple starts exactly where you click."
            useCase={<>Touch-first surfaces — <b>Android apps, FABs, list rows</b> — where the tap point needs visible acknowledgement on a large target.</>}
            why={<>Anchoring the ripple to the cursor&apos;s <b>exact coordinates</b> ties cause to effect. It answers &quot;did it register my tap, and where?&quot; in one gesture.</>}>
            <Ripple />
          </DemoCard>

          <DemoCard num="03" title="Stateful submit" hint="Click to watch idle → loading → success."
            useCase={<>Any action with a wait: <b>payments, sign-ups, saving a form.</b> The button becomes its own progress indicator.</>}
            why={<>One element carries three states, so attention never leaves the click point. Collapsing to a spinner <b>also disables it</b> — preventing double-submits.</>}>
            <StatefulSubmit />
          </DemoCard>

          <DemoCard num="04" title="Magnetic pull" warmer hint="Move your cursor near it — it leans toward you."
            useCase={<>A single <b>hero CTA</b> on landing pages or portfolios, where one button should feel special and draw the eye.</>}
            why={<>Slight movement toward the cursor reads as &quot;eagerness.&quot; Use it <b>sparingly</b> — one per screen. On everything at once it becomes noise.</>}>
            <Magnetic />
          </DemoCard>

          <DemoCard num="05" title="Like burst" warmer
            useCase={<>Social actions — <b>likes, favorites, saves, reactions.</b> The classic Twitter/Instagram heart.</>}
            why={<>A color flip alone is easy to miss. The <b>scale pop + particle burst</b> rewards the tap and makes a tiny action feel celebratory.</>}>
            <LikeBurst />
          </DemoCard>

          <DemoCard num="06" title="Copy to clipboard" hint="Click — the label confirms the copy, then resets."
            useCase={<><b>Coupon codes, API keys, share links, install commands.</b> Anything a user needs to paste elsewhere.</>}
            why={<>Copying is invisible by nature. A momentary <b>&quot;Copied!&quot;</b> swap (then auto-revert) confirms success without a disruptive popup.</>}>
            <CopyButton />
          </DemoCard>

          <DemoCard num="07" title="Toggle switch" hint="Flip it — the thumb glides with a slight overshoot."
            useCase={<><b>Settings and preferences</b> that apply instantly (no Save button): dark mode, notifications, Wi-Fi.</>}
            why={<>The thumb travel + color change makes on/off unmistakable. The <b>spring easing</b> gives a satisfying physical &quot;click.&quot; Built on a real checkbox, so it&apos;s keyboard-accessible.</>}>
            <div className="switch-row">
              <span className="switch">
                <input type="checkbox" id="toggle1" />
                <span className="track" />
                <span className="thumb" />
              </span>
              <label htmlFor="toggle1">Enable notifications</label>
            </div>
          </DemoCard>

          <DemoCard num="08" title="Hamburger → X morph"
            useCase={<>The <b>mobile menu button</b> on virtually every responsive site. Opens nav; the same button closes it.</>}
            why={<>Morphing the three lines <b>into</b> the close icon shows they&apos;re the same control in two states. The motion teaches &quot;tap again to undo.&quot;</>}>
            <Hamburger />
          </DemoCard>
        </main>
      </div>
    </>
  );
}
