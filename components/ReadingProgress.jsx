"use client";

import { useEffect, useRef } from "react";

/* Interaction 27 — a gradient bar (fixed at the very top) whose width
   tracks how far down the page you've scrolled. Driven purely by scrollY. */
export default function ReadingProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      if (ref.current) ref.current.style.width = pct + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className="reading" ref={ref} />;
}
