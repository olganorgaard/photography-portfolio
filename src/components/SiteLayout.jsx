import { useState } from "react";
import { Link } from "react-router-dom";

export const photos = {
  hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=88",
  story: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1400&q=85",
  wedding: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1400&q=85",
  couple: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=85",
  family: "https://images.unsplash.com/photo-1504151932400-72d4384f04b3?auto=format&fit=crop&w=1400&q=85",
  portrait: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1400&q=85",
  detail: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
  beach: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=85",
  ceremony: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85",
  maternity: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1400&q=85",
};

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Link className="brand" to="/" onClick={closeMenu}>
        <span className="brand-name">Olga Kozlova</span>
        <span className="brand-role">photography</span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/portfolio">Portfolio</Link>
        <Link to="/prices">Prices</Link>
        <Link className="nav-cta" to="/contact">Contact me</Link>
      </nav>
      <div className={`mobile-nav ${menuOpen ? "open" : ""}`}>
        <button
          className="mobile-nav-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        {menuOpen && (
          <nav aria-label="Mobile navigation">
            <Link to="/" onClick={closeMenu}>Home</Link>
            <Link to="/portfolio" onClick={closeMenu}>Portfolio</Link>
            <Link to="/prices" onClick={closeMenu}>Prices</Link>
            <Link to="/contact" onClick={closeMenu}>Contact me</Link>
          </nav>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <span className="footer-script">Let&apos;s make something beautiful.</span>
        <Link className="footer-email" to="/contact">hello@olgakozlova.photo</Link>
      </div>
      <nav className="footer-links" aria-label="Footer navigation">
        <Link to="/portfolio">Portfolio</Link>
        <Link to="/prices">Prices</Link>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
      </nav>
      <p className="photo-credit">
        Demo photography from <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash</a>.
      </p>
      <p className="copyright">© {new Date().getFullYear()} Olga Kozlova Photography</p>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, copy }) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-intro-copy">{copy}</p>
    </section>
  );
}
