export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-content footer-inner">
        <div>
          <a className="brand" href="#top" aria-label="Carol Boys home">
            <span aria-hidden>Carol</span>
            <span aria-hidden className="brand-accent">
              Boys
            </span>
          </a>
          <p className="muted">Crafting unforgettable winter soundscapes since 2012.</p>
        </div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#events">Events</a>
          <a href="#sound">Sound</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Carol Boys Ensemble.</span>
          <span>Made with harmony in New York &amp; beyond.</span>
        </div>
      </div>
    </footer>
  );
}
