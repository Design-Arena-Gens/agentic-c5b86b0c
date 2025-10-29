export function HeroSection() {
  return (
    <section id="top" className="hero-section">
      <div className="section-content hero-inner">
        <div className="hero-copy glass-panel">
          <span className="eyebrow">Holiday Harmonies Reimagined</span>
          <h1 className="display-title">
            The Carol Boys bring luminous vocals to every winter celebration.
          </h1>
          <p className="subtitle">
            Blending timeless classics with unexpected arrangements, our nine-piece vocal ensemble fills the room with
            cinematic warmth and sparkling energy.
          </p>
          <div className="hero-actions">
            <a className="button" href="#contact">
              Request a Date
            </a>
            <a className="button secondary" href="#sound">
              Explore Our Sound
            </a>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>12+</dt>
              <dd>Years of festive performances</dd>
            </div>
            <div>
              <dt>150</dt>
              <dd>Seasonal shows last winter</dd>
            </div>
            <div>
              <dt>98%</dt>
              <dd>Client happiness rating</dd>
            </div>
          </dl>
        </div>
        <div className="hero-art">
          <div className="hero-spotlight">
            <div className="halo" aria-hidden />
            <div className="orb orb-1" aria-hidden />
            <div className="orb orb-2" aria-hidden />
            <div className="orb orb-3" aria-hidden />
          </div>
          <div className="hero-quote glass-panel">
            <p>
              “Carol Boys transformed our downtown tree lighting into a cinematic experience. The audience was
              spellbound from the very first chord.”
            </p>
            <span className="muted">— Mila Porter, City of Evergreen Events</span>
          </div>
        </div>
      </div>
    </section>
  );
}
