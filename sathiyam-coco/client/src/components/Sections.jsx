import { WHY, PROCESS, USES, QUALITY, QUALITY_SPECS, SPEC_PANELS, SPEC_STATS, BLOG, FAQ, SITE, waLink } from "../data/site.js";
import Reveal from "./Reveal.jsx";
import { Icon } from "./Icons.jsx";
import { FibreField } from "./ProductArt.jsx";

export function About() {
  return (
    <section className="section section--alt" id="about">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">About us</p>
          <h2>A cleaner, greener growing medium</h2>
          <p className="lead">{SITE.name} turns coconut husk into coco peat and coir products for growers, nurseries and buyers who need steady quality. {/* TODO: add your story, year started and capacity */}</p>
        </Reveal>
        <div className="why">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 80} className="why__item">
              <span className="why__icon"><Icon name={w.icon} size={26} /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section process" id="process">
      <FibreField className="process__fibre" count={22} seed={3} />
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">From husk to product</p>
          <h2>How we make it</h2>
          <p className="lead">A simple, controlled chain that keeps quality steady from the first husk to the last pallet.</p>
        </Reveal>
        <ol className="steps">
          {PROCESS.map((s, i) => (
            <Reveal as="li" key={s.step} delay={i * 90} className="step">
              <span className="step__n">{s.step}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Uses() {
  return (
    <section className="section section--alt" id="uses">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Applications</p>
          <h2>Where our coir goes to work</h2>
        </Reveal>
        <div className="uses">
          {USES.map((u, i) => (
            <Reveal key={u.title} delay={(i % 3) * 80} className="use">
              <h3>{u.title}</h3>
              <p>{u.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Quality() {
  return (
    <section className="section" id="quality">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Quality</p>
          <h2>Tested, graded and packed with care</h2>
          <p className="lead">Consistent product is not an accident. These are the checks every batch goes through.</p>
        </Reveal>
        <div className="why why--4">
          {QUALITY.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 80} className="why__item">
              <span className="why__icon"><Icon name={w.icon} size={26} /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
        <dl className="qspecs">
          {QUALITY_SPECS.map((q) => (
            <div key={q.label}><dt>{q.label}</dt><dd>{q.value}</dd></div>
          ))}
        </dl>
        <p className="fineprint" style={{ textAlign: "center" }}>Typical values. Exact specification is confirmed per order.</p>
      </div>
    </section>
  );
}

export function Specifications() {
  return (
    <section className="section" id="specifications">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Technical data</p>
          <h2>Specifications</h2>
        </Reveal>
        <div className="specpanels">
          {SPEC_PANELS.map((p, i) => (
            <Reveal key={p.title} delay={i * 90} className="specpanel">
              <h3>{p.title}</h3>
              <dl>
                {p.rows.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
        <div className="specstats">
          {SPEC_STATS.map((s) => (
            <div key={s.l}><strong>{s.v}</strong><span>{s.l}</span></div>
          ))}
        </div>
        <p className="fineprint" style={{ textAlign: "center" }}>Typical values. Exact specification is confirmed per order.</p>
      </div>
    </section>
  );
}

export function Blog() {
  return (
    <section className="section section--alt" id="blog">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Blog</p>
          <h2>Grow smarter with coco peat</h2>
        </Reveal>
        <div className="posts">
          {BLOG.map((b, i) => (
            <Reveal key={b.title} as="article" delay={i * 80} className="post">
              <span className="tag">{b.tag}</span>
              <h3>{b.title}</h3>
              <p>{b.excerpt}</p>
              <details>
                <summary>Read more</summary>
                {b.body.map((t) => <p key={t}>{t}</p>)}
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container container--narrow">
        <Reveal className="section__head">
          <p className="eyebrow">FAQ</p>
          <h2>Questions growers ask us</h2>
        </Reveal>
        <div className="faq">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <p className="faq__more">Still have a question? <a href={waLink("Hi, I have a question about your products.")} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a></p>
      </div>
    </section>
  );
}
