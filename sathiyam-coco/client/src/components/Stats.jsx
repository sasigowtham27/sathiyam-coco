import { STATS } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function Stats() {
  return (
    <section className="stats" aria-label="At a glance">
      <div className="container stats__grid">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
