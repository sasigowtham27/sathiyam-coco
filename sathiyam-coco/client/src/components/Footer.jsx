import { NAV, SITE } from "../data/site.js";
import { Logo } from "./Navbar.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          <p className="footer__blurb">Premium coco peat and coir fibre, made from renewable coconut husk.</p>
        </div>
        <nav aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>
        <div className="footer__contact">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={`tel:+${SITE.whatsapp}`}>{SITE.phoneDisplay}</a>
          <span>{SITE.location}</span>
        </div>
      </div>
      <div className="container footer__bar">
        <span>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
      </div>
    </footer>
  );
}
