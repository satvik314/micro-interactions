# Micro-Interactions — A Hands-On Learning Kit

A **Next.js** app that teaches **29 essential micro-interactions** by example. Every
interaction is shown in a realistic context (a checkout button, a signup field, a
progress bar) with a short note on **the use case** and **why it works** — not just
abstract demos.

Built with the Next.js App Router + React. Each interaction is a small, readable
component, so you can open the source and see exactly how it's built.

## Run it locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

That's it — no other setup.

## Deploy to Vercel

This is a standard Next.js app, so Vercel needs zero configuration:

1. Push this repo to GitHub (already done if you're reading this there).
2. Go to **[vercel.com/new](https://vercel.com/new)**, import the repo, and click **Deploy**.
   Vercel auto-detects Next.js, runs `next build`, and gives you a live URL.

Prefer the CLI? `npm i -g vercel` then run `vercel` in this folder.

## Routes

| Route | Lesson |
|---|---|
| `/` | Hub + the mental model every interaction shares |
| `/buttons` | Buttons & click feedback — 8 interactions |
| `/forms` | Forms & inputs — 8 interactions |
| `/feedback` | Feedback & system status — 7 interactions |
| `/navigation` | Navigation & content reveal — 6 interactions |

## The 29 interactions

**Buttons & clicks** — 1. Tactile press · 2. Material ripple · 3. Stateful submit
(idle→loading→success) · 4. Magnetic pull · 5. Like burst · 6. Copy to clipboard ·
7. Toggle switch · 8. Hamburger → X morph

**Forms & inputs** — 9. Floating label · 10. Live validation · 11. Password strength ·
12. Character counter · 13. Animated checkbox · 14. Segmented control ·
15. Expanding search · 16. Quantity stepper

**Feedback & status** — 17. Skeleton loader · 18. Toast notification ·
19. Multi-step progress · 20. Count-up number · 21. Tooltip · 22. Star rating ·
23. Success confirmation

**Navigation & reveal** — 24. Card hover lift · 25. Accordion · 26. Animated tab
underline · 27. Reading progress bar · 28. Back-to-top reveal · 29. Image zoom +
caption reveal

## Project structure

```
app/
  layout.jsx          Root layout + metadata
  globals.css         The whole design system (tokens, easings) + every demo's styles
  page.jsx            Home / hub (static server component)
  icon.svg            App favicon
  buttons/            ┐
  forms/              │ each lesson = a server page.jsx (for the tab title)
  feedback/           │ + a "use client" Lesson.jsx holding the interactive demos
  navigation/         ┘
components/
  TopNav.jsx          Sticky lesson nav (highlights the current route)
  DemoCard.jsx        The card wrapper (number, title, stage, use-case, why)
  ReadingProgress.jsx Interaction 27 (page-level scroll bar)
  BackToTop.jsx       Interaction 28 (page-level scroll button)
```

## The mental model

Every micro-interaction, however small, has four parts (Dan Saffer's model):

1. **Trigger** — what starts it (a tap, a hover, a scroll, or a system event).
2. **Rules** — what's allowed to happen, and in what order.
3. **Feedback** — the visible/audible response. *This is where the craft lives.*
4. **Loops & Modes** — how it behaves on repeat and any temporary states (e.g. "loading").

A bonus fifth principle runs through the kit: the **easing curve**. The same movement
feels mechanical, bouncy, or elegant depending entirely on its timing function. See the
`--ease-spring`, `--ease-out`, and `--ease-std` variables in `globals.css` — try changing
one and reloading.

## Accessibility

Real `<button>`/`<input>` elements, `aria-*` state, keyboard focus styles, and a global
`prefers-reduced-motion` guard that disables animation for users who ask for it. Good
micro-interactions are also *optional* ones.
