const testimonials = [
  {
    quote:
      'Our guests were spellbound. The Carol Boys curated a fully bespoke set for our brand reveal and even incorporated our sonic logo into a carol.',
    name: 'Elena Lewis',
    role: 'Creative Director, Hartwell & Co.'
  },
  {
    quote:
      'Professional, punctual, and positively magnetic on stage. They turned our winter gala into a snow globe dream.',
    name: 'Darius Cole',
    role: 'VP Experience, Lumen Hotels'
  },
  {
    quote:
      'Their arrangements are sophisticated yet deeply heartfelt. Guests were still humming the closing number as they exited the ballroom.',
    name: 'Priya Sharma',
    role: 'Director of Events, Silverline Foundation'
  }
];

export function TestimonialsSection() {
  return (
    <section className="testimonials-section">
      <div className="section-content">
        <span className="eyebrow">Word of Mouth</span>
        <h2 className="section-title">Applause from our partners.</h2>
        <div className="cards-grid testimonials-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="glass-panel testimonial-card">
              <p>“{testimonial.quote}”</p>
              <footer>
                <strong>{testimonial.name}</strong>
                <span className="muted">{testimonial.role}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
