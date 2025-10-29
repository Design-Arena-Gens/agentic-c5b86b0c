const repertoire = [
  'Velvet reinterpretations of “Silent Night” and “O Holy Night”',
  'Uplifting mashups that weave classic carols with neo-soul harmonies',
  'Interactive sing-alongs backed by live loopers and handbells'
];

export function SoundSection() {
  return (
    <section id="sound" className="sound-section">
      <div className="section-content sound-inner">
        <div className="sound-visual glass-panel">
          <div className="gradient-ring" aria-hidden />
          <div className="waveform" aria-hidden>
            {Array.from({ length: 28 }).map((_, index) => (
              <span key={index} style={{ height: `${Math.random() * 60 + 40}%` }} />
            ))}
          </div>
          <div className="sound-meta">
            <span className="tag">Featured Arrangement</span>
            <h3>“Midnight Noel”</h3>
            <p className="muted">
              A cinematic build blending male lead vocals with soaring soprano descants, strings, and a heartbeat rhythm.
            </p>
          </div>
        </div>
        <div className="sound-copy">
          <span className="eyebrow">The Sound</span>
          <h2 className="section-title">Classic carols dressed in velvet harmonies.</h2>
          <p className="muted">
            Every arrangement is crafted by our in-house music director, layering velvety bass lines, crystalline tenor
            leads, and shimmering soprano descants. The result? A cinematic energy that feels both nostalgic and
            refreshingly new.
          </p>
          <ul className="sound-list">
            {repertoire.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a className="button" href="mailto:booking@carolboys.com?subject=Carol%20Boys%20Booking">
            Request our 2024 Songbook
          </a>
        </div>
      </div>
    </section>
  );
}
