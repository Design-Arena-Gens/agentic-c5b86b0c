const highlights = [
  {
    title: 'Tailored Set Lists',
    description: 'Curated repertoire that blends yuletide favorites with contemporary twists suited to your audience.'
  },
  {
    title: 'Premier Vocalists',
    description: 'Award-winning vocal arrangers and soloists delivering lush harmonies and velvet-smooth leads.'
  },
  {
    title: 'Full-Service Experience',
    description: 'From sound reinforcement to wardrobe coordination, we handle every detail with polish.'
  }
];

export function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="section-content about-inner">
        <div className="about-copy">
          <span className="eyebrow">Who We Are</span>
          <h2 className="section-title">Carol Boys is the soundtrack of winter enchantment.</h2>
          <p className="muted">
            Founded atop a candlelit rooftop in 2012, the Carol Boys have evolved from neighborhood harmonizers to a
            touring vocal collective performing for luxury hotels, corporate galas, and intimate soirées. Each season we
            craft immersive musical moments that feel tailor-made for your celebration.
          </p>
          <p className="muted">
            Our singers are conservatory-trained vocalists, session musicians, and Broadway stand-ins who bring
            charisma, precision, and heartfelt storytelling to the carols you love.
          </p>
        </div>
        <div className="about-highlights">
          {highlights.map((item) => (
            <article key={item.title} className="glass-panel about-card">
              <h3 className="card-title">{item.title}</h3>
              <p className="muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
