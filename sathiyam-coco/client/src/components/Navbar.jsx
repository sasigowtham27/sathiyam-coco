import { useEffect, useMemo, useRef, useState } from "react";
import { NAV, PRODUCT_GROUPS, PRODUCT_ORDER, SITE, openProduct } from "../data/site.js";
import { seedProducts } from "../data/products.js";
import { Icon } from "./Icons.jsx";

export function Logo({ className = "" }) {
  return (
    <a href="#top" className={`logo ${className}`} aria-label={`${SITE.name} home`}>
      <img className="logo__dark" src="/logo.jpg" alt={SITE.name} width="440" height="286" decoding="async" />
      <img className="logo__light" src="/logo-tile.webp" alt="" aria-hidden="true" width="260" height="162" decoding="async" />
    </a>
  );
}

// Group the catalogue for the dropdown: [["Coco Peat", [products]], ...]
function useProductGroups() {
  return useMemo(() => {
    const map = new Map();
    const pos = (p) => (PRODUCT_ORDER.includes(p.slug) ? PRODUCT_ORDER.indexOf(p.slug) : 99);
    seedProducts.filter((p) => !(p.hidden && !p.image)).sort((a, b) => pos(a) - pos(b)).forEach((p) => {
      const g = p.menu?.group || p.category;
      map.set(g, [...(map.get(g) || []), p]);
    });
    const rank = (c) => (PRODUCT_GROUPS.includes(c) ? PRODUCT_GROUPS.indexOf(c) : 99);
    return [...map.entries()].sort((a, b) => rank(a[0]) - rank(b[0]));
  }, []);
}

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute("data-theme") || "dark");
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#fffaf2" : "#0a0907");
    try { localStorage.setItem("theme", next); } catch (e) { /* private mode: ignore */ }
    setTheme(next);
  };
  return [theme, toggle];
}

const MOBILE_QUERY = "(max-width: 1080px)";

export default function Navbar() {
  const [open, setOpen] = useState(false); // mobile menu
  const [menu, setMenu] = useState(false); // products dropdown
  const [scrolled, setScrolled] = useState(false);
  const itemRef = useRef(null);
  const groups = useProductGroups();
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  // Close the dropdown on outside click or Escape
  useEffect(() => {
    if (!menu) return;
    const onDown = (e) => itemRef.current && !itemRef.current.contains(e.target) && setMenu(false);
    const onKey = (e) => e.key === "Escape" && setMenu(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const closeAll = () => {
    setOpen(false);
    setMenu(false);
  };

  const isMobile = () => window.matchMedia(MOBILE_QUERY).matches;

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-menu" : ""}`}>
      <div className="container nav__inner">
        <Logo />
        <div className="nav__right">
        <nav className={`nav__links ${open ? "is-open" : ""}`} aria-label="Primary">
          {NAV.map((n) =>
            n.menu ? (
              <div
                key={n.href}
                ref={itemRef}
                className={`nav__item has-menu ${menu ? "is-open" : ""}`}
                onMouseEnter={() => !isMobile() && setMenu(true)}
                onMouseLeave={() => !isMobile() && setMenu(false)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && !isMobile() && setMenu(false)}
              >
                <a
                  href={n.href}
                  className="nav__trigger"
                  aria-haspopup="true"
                  aria-expanded={menu}
                  onFocus={() => !isMobile() && setMenu(true)}
                  onClick={(e) => {
                    // On phones the first tap opens the list; on desktop the link goes to the products section
                    if (isMobile()) {
                      e.preventDefault();
                      setMenu((m) => !m);
                    } else closeAll();
                  }}
                >
                  {n.label}
                  <Icon name="chev" size={16} className="nav__chev" />
                </a>

                <div className="mega" role="group" aria-label="Our products">
                  {groups.map(([cat, items]) => (
                    <div className="mega__col" key={cat}>
                      <h4>{cat}</h4>
                      <ul>
                        {items.map((p) => (
                          <li key={p.slug}>
                            <a
                              href="#products"
                              onClick={(e) => {
                                e.preventDefault();
                                closeAll();
                                openProduct(p.slug);
                              }}
                            >
                              {p.menu?.label || p.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="mega__foot">
                    <span>Need something else? We make to order.</span>
                    <a href="#products" onClick={closeAll}>
                      View all products <Icon name="arrow" size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <a key={n.href} href={n.href} onClick={closeAll}>
                {n.label}
              </a>
            )
          )}
          <a className="btn btn--sm btn--primary nav__cta" href="#contact" onClick={closeAll}>
            Request a quote
          </a>
        </nav>
        <button className="theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Light mode" : "Dark mode"}>
          <Icon name={theme === "dark" ? "sun" : "moon"} size={20} />
        </button>
        <button className="nav__toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          <Icon name={open ? "close" : "menu"} />
        </button>
        </div>
      </div>
    </header>
  );
}
