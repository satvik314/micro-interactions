"use client";

import { useEffect, useRef, useState } from "react";
import TopNav from "@/components/TopNav";
import DemoCard from "@/components/DemoCard";
import ReadingProgress from "@/components/ReadingProgress";
import BackToTop from "@/components/BackToTop";

/* ── 25 · Accordion ───────────────────────────────────────────────── */
function Accordion() {
  const ITEMS = [
    { q: "Do you offer refunds?", a: "Yes — full refund within 30 days, no questions asked." },
    { q: "Can I change plans later?", a: "Anytime. Upgrades apply instantly; downgrades at the next cycle." },
    { q: "Is my data secure?", a: "All data is encrypted in transit and at rest. We're SOC 2 compliant." },
  ];
  const [open, setOpen] = useState(0); // single-open; -1 = all closed
  return (
    <div className="acc">
      {ITEMS.map((it, i) => (
        <div className={"acc-item" + (open === i ? " open" : "")} key={it.q}>
          <button className="acc-q" onClick={() => setOpen((cur) => (cur === i ? -1 : i))} aria-expanded={open === i}>
            {it.q}<span className="chev">⌄</span>
          </button>
          <div className="acc-body"><div><p>{it.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

/* ── 26 · Animated tab underline ──────────────────────────────────── */
function Tabs() {
  const TABS = [
    { label: "Overview", content: "A quick summary of the product and its key features." },
    { label: "Reviews", content: "★★★★☆ — 1,204 verified reviews from happy customers." },
    { label: "Shipping", content: "Free 2-day shipping on orders over $50. Returns are easy." },
  ];
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  const [ink, setInk] = useState({ left: 0, width: 0 });
  useEffect(() => {
    const measure = () => {
      const b = refs.current[active];
      if (b) setInk({ left: b.offsetLeft, width: b.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);
  return (
    <div className="tabs">
      <div className="tabs__bar">
        {TABS.map((t, i) => (
          <button key={t.label} ref={(el) => (refs.current[i] = el)} className={i === active ? "active" : ""} onClick={() => setActive(i)}>
            {t.label}
          </button>
        ))}
        <span className="tabs__ink" style={{ left: ink.left, width: ink.width }} />
      </div>
      <div className="tabs__panel" key={active}>{TABS[active].content}</div>
    </div>
  );
}

export default function Lesson() {
  return (
    <>
      <ReadingProgress />
      <TopNav />
      <div className="wrap">
        <header className="lead">
          <div className="lead__kicker">Lesson 04 · 6 interactions</div>
          <h1>Navigation &amp; Content Reveal</h1>
          <p>
            How users move through a page and discover what&apos;s on it. These interactions guide
            the eye, signal &quot;this is clickable&quot;, and reveal detail at the right moment — without
            a single page reload. <b>Try hovering the cards, and scroll the page to see #27 and #28 fire.</b>
          </p>
        </header>

        <main className="grid">
          <DemoCard num="24" title="Card hover lift" hint="Hover the card."
            useCase={<><b>Product grids, blog cards, gallery tiles.</b> Signalling that a whole block is one clickable unit.</>}
            why={<>Lifting the card with a deeper shadow mimics picking it up off the page. Revealing the <b>Add to cart</b> action on hover keeps the resting state clean.</>}>
            <div className="product">
              <div className="product__img" />
              <div className="product__body">
                <h4>Studio Headphones</h4>
                <span className="price">$149.00</span>
                <div className="product__cart">+ Add to cart</div>
              </div>
            </div>
          </DemoCard>

          <DemoCard num="25" title="Accordion"
            useCase={<><b>FAQs, settings sections, mobile menus, product specs.</b> Dense info that shouldn&apos;t all show at once.</>}
            why={<>The smooth height animation (and rotating chevron) shows content <b>growing out of</b> the header you clicked, so you keep your bearings.</>}>
            <Accordion />
          </DemoCard>

          <DemoCard num="26" title="Animated tab underline"
            useCase={<><b>Product detail pages, dashboards, profile sections.</b> Switching views in the same space.</>}
            why={<>The underline <b>slides</b> from the old tab to the new one, visually carrying your attention across. The panel cross-fades so the swap feels like one motion.</>}>
            <Tabs />
          </DemoCard>

          <DemoCard num="29" title="Image zoom + caption reveal" hint="Hover the image."
            useCase={<><b>Portfolios, travel/real-estate listings, editorial galleries.</b> Photo-led grids.</>}
            why={<>The image scales <b>inside a fixed frame</b> (clipped by <code>overflow:hidden</code>), so only the photo moves — feeling like a camera push-in. Captions slide up on demand.</>}>
            <div className="photo">
              <div className="photo__img" />
              <div className="photo__overlay">
                <h4>Alpine Trek</h4>
                <p>7-day guided expedition · from $1,290</p>
              </div>
            </div>
          </DemoCard>

          <DemoCard num="27" title="Reading progress bar" hint="Look at the very top of this page and scroll — the gradient bar tracks how far you've read."
            useCase={<><b>Long-form articles, blog posts, documentation.</b> Medium popularized this exact bar.</>}
            why={<>It answers &quot;how much is left?&quot; at a glance, which reduces the fatigue of a long page. It&apos;s ambient — driven purely by <code>scrollY</code>.</>}>
            <div style={{ fontSize: 42 }}>📖</div>
          </DemoCard>

          <DemoCard num="28" title="Back-to-top reveal" hint="Scroll down a bit — a round button appears bottom-right. Click it to glide back up."
            useCase={<><b>Any long page:</b> articles, infinite feeds, comment threads, mobile catalogs.</>}
            why={<>The button stays hidden until you&apos;ve scrolled enough to need it — appearing only when relevant keeps the UI calm. The <b>smooth scroll</b> preserves your sense of place.</>}>
            <div style={{ fontSize: 42 }}>⬆️</div>
          </DemoCard>
        </main>
      </div>
      <BackToTop />
    </>
  );
}
