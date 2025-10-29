type SeasonalEvent = {
  month: string;
  title: string;
  location: string;
  description: string;
  detail: string;
};

const seasonalEvents: SeasonalEvent[] = [
  {
    month: 'November',
    title: 'Luminary Launch Party',
    location: 'Skyline Conservatory',
    description: 'Atmospheric opener with bespoke lighting design and immersive staging.',
    detail: 'Ideal for city tree lightings and brand unveilings.'
  },
  {
    month: 'December',
    title: 'Snowfall Sessions',
    location: 'Vine & Velvet Lounge',
    description: 'An intimate 75-minute show with jazz-laced classics and storytelling interludes.',
    detail: 'Perfect for corporate and hospitality gatherings.'
  },
  {
    month: 'December',
    title: 'Midnight Processional',
    location: 'Cathedral of St. Lucia',
    description: 'Processional arrangements composed for the cathedral’s candlelight mass.',
    detail: 'Featuring six-part a cappella and handbell accompaniment.'
  }
];

export function EventsSection() {
  return (
    <section id="events" className="events-section">
      <div className="section-content">
        <div className="section-header">
          <div>
            <span className="eyebrow">Season Calendar</span>
            <h2 className="section-title">Reserve the Carol Boys for your marquee moment.</h2>
          </div>
          <p className="muted">
            We tailor our ensemble size, musical selections, and staging to fit ballrooms, courtyards, and cozy lounges
            alike. Choose a signature experience or collaborate on something entirely bespoke.
          </p>
        </div>
        <div className="cards-grid">
          {seasonalEvents.map((event) => (
            <article key={`${event.title}-${event.location}`} className="glass-panel event-card">
              <span className="tag">{event.month}</span>
              <h3 className="card-title">{event.title}</h3>
              <p className="muted">{event.location}</p>
              <p className="muted">{event.description}</p>
              <p className="detail">{event.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
