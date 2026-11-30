import { useRef } from "react";
import { FibreField } from "./ProductArt.jsx";
import { Icon, WhatsAppGlyph } from "./Icons.jsx";
import { waLink } from "../data/site.js";

// Falling coco-peat crumbs over the pile (positions are fixed so the render is stable)
const CRUMBS = Array.from({ length: 16 }, (_, i) => ({
  left: 52 + ((i * 37) % 34),
  size: 3 + (i % 4),
  delay: ((i * 0.53) % 5).toFixed(2),
  dur: (3.2 + (i % 5) * 0.55).toFixed(2),
}));

// Decoration used by light mode only: drifting colour blobs and swaying leaves
const LEAVES = [
  { x: 0, y: 11, s: 110, r: -15, d: 7, c: "g1" }, { x: 2, y: 86, s: 90, r: 25, d: 9, c: "g2" },
  { x: 40, y: 92, s: 76, r: 10, d: 8, c: "g3" }, { x: 55, y: 84, s: 110, r: -35, d: 10, c: "g1" },
  { x: 90, y: 14, s: 100, r: 200, d: 8.5, c: "g2" }, { x: 95, y: 66, s: 120, r: 160, d: 11, c: "g1" },
  { x: 72, y: 92, s: 70, r: 215, d: 7.5, c: "r" }, { x: 30, y: 6, s: 54, r: 40, d: 6.5, c: "y" },
  { x: 96, y: 38, s: 46, r: -60, d: 6, c: "y" }, { x: 62, y: 5, s: 56, r: 120, d: 9.5, c: "r" },
];

function HeroDeco() {
  return (
    <div className="hero__deco" aria-hidden="true">
      <span className="blob blob--g" /><span className="blob blob--r" /><span className="blob blob--y" />
      {LEAVES.map((l, i) => (
        <svg key={i} className={`leaf leaf--${l.c}`} viewBox="0 0 80 40" style={{ left: `${l.x}%`, top: `${l.y}%`, "--s": `${l.s}px`, "--r": `${l.r}deg`, "--d": `${l.d}s` }}>
          <path d="M2 20C20 -4 60 -4 78 20 60 44 20 44 2 20Z" fill="currentColor" />
          <path d="M6 20h66" stroke="rgba(255,255,255,.55)" strokeWidth="1.4" fill="none" />
        </svg>
      ))}
    </div>
  );
}

export default function Hero() {
  const tiltRef = useRef(null);
  const onMove = (e) => {
    const el = tiltRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 7}deg) scale(1.02)`;
  };
  const onLeave = () => tiltRef.current && (tiltRef.current.style.transform = "");
  return (
    <section className="hero" id="top">
      <FibreField className="hero__fibre" count={46} seed={11} />
      <div className="hero__glow" aria-hidden="true" />
      <HeroDeco />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">Premium coco peat &amp; coir fibre</p>
          <h1>
            Grown by the coconut.
            <br />
            <em>Refined for every root.</em>
          </h1>
          <p className="lead">
            Sathiyam Coco Products turns coconut husk into clean, consistent growing media and coir for growers, nurseries and
            industry, packed to your spec and shipped in bulk.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary">
              Request a quote <Icon name="arrow" size={18} />
            </a>
            <a
              href={waLink("Hi Sathiyam Coco Products, I'd like a quote.")}
              className="btn btn--ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppGlyph size={18} /> Chat on WhatsApp
            </a>
          </div>
          <ul className="hero__tags" aria-label="Highlights">
            <li>Washed &amp; buffered</li>
            <li>Low EC grades</li>
            <li>Custom packing</li>
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div className="hero__ring" />
          <div className="hero__ring hero__ring--2" />
          <div className="hero__photo">
            <div className="hero__tilt" ref={tiltRef}>
              <img src="/images/hero.webp" alt="Sathiyam Coco Products coco peat block" width="660" height="825" fetchpriority="high" decoding="async" />
              <span className="hero__shine" />
              {CRUMBS.map((c, i) => (
                <i key={i} className="crumb" style={{ left: `${c.left}%`, width: c.size, height: c.size, animationDelay: `${c.delay}s`, animationDuration: `${c.dur}s` }} />
              ))}
            </div>
          </div>
          <div className="chip chip--a"><b>5 kg</b> expands to a bulk of airy media</div>
          <div className="chip chip--b"><b>pH 5.5–6.5</b> typical range</div>
          <div className="chip chip--c"><b>100%</b> natural, renewable</div>
        </div>
      </div>
      <a href="#products" className="scroll-cue" aria-label="Scroll to products">
        <span />
      </a>
    </section>
  );
}
