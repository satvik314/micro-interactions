"use client";

import { useEffect, useRef, useState } from "react";
import TopNav from "@/components/TopNav";
import DemoCard from "@/components/DemoCard";

/* ── 10 · Live validation ─────────────────────────────────────────── */
function LiveValidation() {
  const [value, setValue] = useState("");
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let state = "", msg = "Enter an email — checked as you type.", color;
  if (value.trim() !== "") {
    if (re.test(value.trim())) { state = "ok"; msg = "✓ Looks good!"; color = "var(--success)"; }
    else { state = "bad"; msg = "That doesn’t look like a valid email yet."; color = "var(--danger)"; }
  }
  return (
    <div className="field-w">
      <div className={"valid" + (state ? " " + state : "")}>
        <input type="email" placeholder="you@example.com" value={value} onChange={(e) => setValue(e.target.value)} />
        <svg className="vicon tick" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6" /></svg>
        <svg className="vicon cross" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </div>
      <p className="vmsg" style={{ color }}>{msg}</p>
    </div>
  );
}

/* ── 11 · Password strength ───────────────────────────────────────── */
function PasswordStrength() {
  const [value, setValue] = useState("");
  const palette = ["", "#ef4444", "#f59e0b", "#eab308", "#16a34a"];
  const words = ["Type to see strength", "Weak", "Fair", "Good", "Strong"];
  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  if (value.length === 0) score = 0;
  return (
    <div className="pw field-w">
      <input type="password" placeholder="Create a password" value={value} onChange={(e) => setValue(e.target.value)} />
      <div className="pw-bars">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} style={{ background: i < score ? palette[score] : "var(--line)" }} />
        ))}
      </div>
      <p className="pw-label" style={{ color: score ? palette[score] : "var(--muted)" }}>{words[score]}</p>
    </div>
  );
}

/* ── 12 · Character counter ───────────────────────────────────────── */
function CharCounter() {
  const MAX = 120, WARN = 100;
  const [value, setValue] = useState("");
  const len = value.length;
  const cls = "cc-count" + (len > MAX ? " over" : len >= WARN ? " warn" : "");
  return (
    <div className="cc field-w">
      <textarea placeholder="What's happening?" value={value} onChange={(e) => setValue(e.target.value)} />
      <div className="cc-foot"><span className={cls}>{len} / {MAX}</span></div>
    </div>
  );
}

/* ── 13 · Animated checkbox ───────────────────────────────────────── */
function Check({ label, defaultChecked }) {
  return (
    <label className="chk">
      <input type="checkbox" defaultChecked={defaultChecked} />
      <span className="box"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6" /></svg></span>
      <span className="chk-text">{label}</span>
    </label>
  );
}

/* ── 14 · Segmented control ───────────────────────────────────────── */
function SegmentedControl() {
  const OPTIONS = ["Monthly", "Yearly", "Lifetime"];
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  useEffect(() => {
    const measure = () => {
      const b = refs.current[active];
      if (b) setPill({ left: b.offsetLeft, width: b.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);
  return (
    <>
      <div className="seg">
        <span className="pill" style={{ left: pill.left, width: pill.width }} />
        {OPTIONS.map((o, i) => (
          <button key={o} ref={(el) => (refs.current[i] = el)} className={i === active ? "active" : ""} onClick={() => setActive(i)}>
            {o}
          </button>
        ))}
      </div>
      <p className="seg-out">Billing: <b>{OPTIONS[active]}</b></p>
    </>
  );
}

/* ── 15 · Expanding search ────────────────────────────────────────── */
function ExpandingSearch() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const box = useRef(null);
  const input = useRef(null);
  useEffect(() => {
    const onDocClick = (e) => {
      if (box.current && !box.current.contains(e.target) && !value) setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [value]);
  const toggle = (e) => {
    e.stopPropagation();
    setOpen((o) => {
      const next = !o;
      if (next) setTimeout(() => input.current && input.current.focus(), 0);
      return next;
    });
  };
  return (
    <div className={"search" + (open ? " open" : "")} ref={box}>
      <button aria-label="Search" onClick={toggle}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
      </button>
      <input ref={input} type="text" placeholder="Search products…" value={value} onChange={(e) => setValue(e.target.value)} />
    </div>
  );
}

/* ── 16 · Quantity stepper ────────────────────────────────────────── */
function QuantityStepper() {
  const MIN = 1, MAX = 10;
  const [qty, setQty] = useState(1);
  const [dir, setDir] = useState(1);
  const [tick, setTick] = useState(0); // bumping the key replays the slide animation
  const change = (delta) => {
    setQty((q) => {
      const next = Math.min(MAX, Math.max(MIN, q + delta));
      if (next !== q) { setDir(delta); setTick((t) => t + 1); }
      return next;
    });
  };
  return (
    <div className="stepper">
      <button aria-label="Decrease" disabled={qty <= MIN} onClick={() => change(-1)}>−</button>
      <div className="qty">
        <span key={tick} className="qty-flash" style={{ "--from": dir > 0 ? "14px" : "-14px" }}>{qty}</span>
      </div>
      <button aria-label="Increase" disabled={qty >= MAX} onClick={() => change(1)}>+</button>
    </div>
  );
}

export default function Lesson() {
  return (
    <>
      <TopNav />
      <div className="wrap">
        <header className="lead">
          <div className="lead__kicker">Lesson 02 · 8 interactions</div>
          <h1>Forms &amp; Inputs</h1>
          <p>
            Forms are where users do the real work — and where they abandon most often.
            Good input micro-interactions reduce anxiety: they label clearly, validate as you go,
            and confirm progress. Type in every field below to feel the difference.
          </p>
        </header>

        <main className="grid">
          <DemoCard num="09" title="Floating label" hint="Click in — the label glides up and out of the way."
            useCase={<>Compact forms — <b>login, signup, checkout</b> — where you want a label&apos;s clarity without the vertical space it normally costs.</>}
            why={<>The label doubles as placeholder, then animates to a persistent caption on focus. You never lose the field&apos;s name.</>}>
            <div className="float field-w">
              <input type="email" id="floatInput" placeholder=" " />
              <label htmlFor="floatInput">Email address</label>
            </div>
          </DemoCard>

          <DemoCard num="10" title="Live validation"
            useCase={<><b>Email, username, and card fields.</b> Catch typos the moment they happen, not after a failed submit.</>}
            why={<>Inline icons + a color border give instant pass/fail. The brief <b>shake</b> on error is a universal &quot;nope&quot; gesture.</>}>
            <LiveValidation />
          </DemoCard>

          <DemoCard num="11" title="Password strength"
            useCase={<><b>Account creation.</b> Nudges users toward stronger passwords without a hard block.</>}
            why={<>Live bars turn an abstract rule (&quot;make it strong&quot;) into visible, achievable progress. Color + words work together.</>}>
            <PasswordStrength />
          </DemoCard>

          <DemoCard num="12" title="Character counter"
            useCase={<><b>Tweets, bios, SMS, meta descriptions</b> — anywhere a hard length limit applies.</>}
            why={<>The counter stays quiet, then shifts to amber near the limit and red+bigger when over. It shows <b>how much runway is left</b>.</>}>
            <CharCounter />
          </DemoCard>

          <DemoCard num="13" title="Animated checkbox"
            useCase={<><b>To-do lists, onboarding checklists, consent and filter options.</b></>}
            why={<>The checkmark is <b>drawn</b> stroke-by-stroke rather than appearing instantly — that motion reads as &quot;completing&quot; an action.</>}>
            <div className="checks">
              <Check label="Confirm email address" defaultChecked />
              <Check label="Add a payment method" />
              <Check label="Invite a teammate" />
            </div>
          </DemoCard>

          <DemoCard num="14" title="Segmented control"
            useCase={<><b>Pricing toggles, view switchers (list/grid), iOS-style filters.</b> Two to four mutually-exclusive options.</>}
            why={<>The sliding pill physically moves the &quot;selected&quot; highlight to your choice — one continuous motion rather than two on/off flickers.</>}>
            <SegmentedControl />
          </DemoCard>

          <DemoCard num="15" title="Expanding search" hint="Click the icon to expand; click away to collapse."
            useCase={<><b>Top navigation bars</b> where search matters but shouldn&apos;t dominate the layout until needed.</>}
            why={<>Search hides as a single icon, then grows into a full field on demand — preserving header space. Auto-focus means you can type immediately.</>}>
            <ExpandingSearch />
          </DemoCard>

          <DemoCard num="16" title="Quantity stepper" hint="Numbers slide in the direction you're counting."
            useCase={<><b>Carts, ticket counts, guest pickers.</b> Faster and less error-prone than typing into a number field.</>}
            why={<>The number slides <b>up</b> when increasing and <b>down</b> when decreasing. The minus button disables at the minimum, so the rules are visible.</>}>
            <QuantityStepper />
          </DemoCard>
        </main>
      </div>
    </>
  );
}
