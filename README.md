# Micro-Interactions — A Hands-On Learning Kit

A self-contained set of pages that teach **29 essential micro-interactions** by example.
Every interaction is shown *in a realistic context* (a checkout button, a signup field, a
checkout progress bar) with a short note on **the use case** and **why it works** — not just
abstract demos.

No build step, no dependencies. Just open the files in a browser.

```
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows
```

`index.html` is the hub. Each lesson is a standalone HTML file with its CSS and JS inline and
commented, so you can read exactly how every effect is built in one place.

## The mental model

Every micro-interaction, however small, has four parts (Dan Saffer's model):

1. **Trigger** — what starts it (a tap, a hover, a scroll, or a system event).
2. **Rules** — what's allowed to happen, and in what order.
3. **Feedback** — the visible/audible response. *This is where the craft lives.*
4. **Loops & Modes** — how it behaves on repeat and any temporary states (e.g. "loading").

A bonus fifth principle runs through the kit: the **easing curve**. The same movement feels
mechanical, bouncy, or elegant depending entirely on its timing function. Watch the
`--ease-spring`, `--ease-out`, and `--ease-std` variables.

## What's inside

### `01-buttons-and-clicks.html` — Buttons & Click Feedback
1. Tactile press · 2. Material ripple · 3. Stateful submit (idle→loading→success) ·
4. Magnetic pull · 5. Like burst · 6. Copy to clipboard · 7. Toggle switch ·
8. Hamburger → X morph

### `02-forms-and-inputs.html` — Forms & Inputs
9. Floating label · 10. Live validation · 11. Password strength meter · 12. Character counter ·
13. Animated checkbox · 14. Segmented control · 15. Expanding search · 16. Quantity stepper

### `03-feedback-and-status.html` — Feedback & System Status
17. Skeleton loader · 18. Toast notification · 19. Multi-step progress · 20. Count-up number ·
21. Tooltip · 22. Star rating · 23. Success confirmation

### `04-navigation-and-content.html` — Navigation & Content Reveal
24. Card hover lift · 25. Accordion · 26. Animated tab underline · 27. Reading progress bar ·
28. Back-to-top reveal · 29. Image zoom + caption reveal

## How to study these

- **Interact first.** Click, hover, type, and scroll through each demo before reading code.
- **Then read the "Why it works" note** under each demo — it explains the design decision.
- **Then open the source.** The CSS for each demo is grouped under a labelled comment block,
  and the JS is split the same way. Try changing an easing curve or a duration and reloading.
- **Accessibility is built in:** real `<button>`/`<input>` elements, `aria-*` state, keyboard
  focus styles, and a global `prefers-reduced-motion` guard that disables animation for users
  who ask for it. Good micro-interactions are also *optional* ones.
