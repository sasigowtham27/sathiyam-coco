import { useEffect, useMemo, useState } from "react";
import { SITE, waLink } from "../data/site.js";
import { seedProducts } from "../data/products.js";
import ProductArt from "./ProductArt.jsx";
import StudioTile from "./StudioTile.jsx";

const ACCENTS = ["#d89a4a", "#7fae6a", "#d9363e"]; // amber, leaf green, logo red
import Reveal from "./Reveal.jsx";
import { Icon } from "./Icons.jsx";

export default function Products() {
  const [products, setProducts] = useState(seedProducts);
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  // Use the API when it is reachable, otherwise keep the bundled catalogue
  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`${SITE.apiBase}/api/products`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => Array.isArray(data) && data.length && setProducts(data))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  // The header dropdown asks us to open a product by slug
  useEffect(() => {
    const onOpen = (e) => {
      const found = products.find((x) => x.slug === e.detail);
      if (found) {
        setFilter("All");
        setActive(found);
      }
    };
    window.addEventListener("open-product", onOpen);
    return () => window.removeEventListener("open-product", onOpen);
  }, [products]);

  // Products flagged hidden (no real photo yet) are left out of the grid and the filter pills
  const shown = useMemo(() => products.filter((p) => !p.hidden), [products]);
  const categories = useMemo(() => ["All", ...new Set(shown.map((p) => p.category))], [shown]);
  const visible = filter === "All" ? shown : shown.filter((p) => p.category === filter);

  return (
    <section className="section" id="products">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Our range</p>
          <h2>Built from the husk, made for growth</h2>
          <p className="lead">From washed coco peat to long-fibre bales, every line can be tuned to your crop, climate and market.</p>
        </Reveal>

        <div className="filters" role="tablist" aria-label="Product categories">
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={filter === c} className={`pill ${filter === c ? "is-on" : ""}`} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className={`cards ${visible.length === 2 || visible.length === 4 ? "cards--even" : ""}`}>
          {visible.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 90} as="article" className="card">
              <div className={`card__art ${p.studio || p.image ? "card__art--studio" : ""}`}>
                {p.studio || p.image ? (
                  <StudioTile product={p} accent={ACCENTS[i % ACCENTS.length]} />
                ) : (
                  <ProductArt kind={p.art} />
                )}
              </div>
              <div className="card__body">
                <span className="tag">{p.category}</span>
                <h3>{p.name}</h3>
                <p>{p.tagline}</p>
                {p.highlights?.length > 0 && (
                  <dl className="hl">
                    {p.highlights.map((h) => (
                      <div key={h.l}><dt>{h.v}</dt><dd>{h.l}</dd></div>
                    ))}
                  </dl>
                )}
                {p.uses?.length > 0 && (
                  <ul className="uses-tags">
                    {p.uses.map((u) => <li key={u}>{u}</li>)}
                  </ul>
                )}
                <div className="card__actions">
                  <button className="link" onClick={() => setActive(p)}>
                    Full specs <Icon name="arrow" size={16} />
                  </button>
                  <a className="link link--wa" href={waLink(`Hi, I'm interested in ${p.name}. Please share price and details.`)} target="_blank" rel="noopener noreferrer">
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={() => setActive(null)}>
          <div className={`modal__panel ${active.studio || active.image ? "" : "modal__panel--solo"}`} onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={() => setActive(null)} aria-label="Close">
              <Icon name="close" />
            </button>
            {(active.studio || active.image) && (
              <div className="modal__art modal__art--studio">
                <StudioTile product={active} accent={ACCENTS[Math.max(0, visible.findIndex((v) => v.slug === active.slug)) % ACCENTS.length]} large />
              </div>
            )}
            <div className="modal__body">
              <span className="tag">{active.category}</span>
              <h3 id="modal-title">{active.name}</h3>
              <p>{active.tagline}</p>
              <ul className="ticks">
                {(active.features || []).map((f) => (
                  <li key={f}>
                    <Icon name="check" size={16} /> {f}
                  </li>
                ))}
              </ul>
              <dl className="specs">
                {Object.entries(active.specs || {}).map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="fineprint">Typical values. Exact specification is confirmed per order.</p>
              <div className="modal__actions">
                <a className="btn btn--primary" href="#contact" onClick={() => setActive(null)}>
                  Request a quote
                </a>
                <a className="btn btn--ghost" href={waLink(`Hi, I'm interested in ${active.name}. Please share price and details.`)} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
