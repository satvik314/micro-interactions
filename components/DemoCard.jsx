/* Presentational card wrapper shared by every demo. No hooks, so it works
   inside both server and client components. The live interaction is passed
   in as `children`; `useCase` and `why` accept JSX (for <b>/<code> accents). */
export default function DemoCard({ num, title, warmer, useCase, why, hint, children }) {
  const tag = warmer ? "tag warmer" : "tag";
  return (
    <article className="demo">
      <div className="demo__head">
        <span className="demo__num">{num}</span>
        <h3>{title}</h3>
      </div>
      <div className="demo__stage">
        {children}
        {hint && <p className="hint">{hint}</p>}
      </div>
      <div className="demo__notes">
        <p className={tag}>Use case</p>
        <p className="body">{useCase}</p>
        <p className={tag}>Why it works</p>
        <p className="body">{why}</p>
      </div>
    </article>
  );
}
