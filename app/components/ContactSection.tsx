export function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-content contact-inner glass-panel">
        <div className="contact-copy">
          <span className="eyebrow">Let’s Plan Your Evening</span>
          <h2 className="section-title">Secure the Carol Boys for your celebration.</h2>
          <p className="muted">
            Share a few details about your gathering and our booking team will craft options within 24 hours. We travel
            nationwide and love tailoring each performance to your venue.
          </p>
          <div className="contact-meta">
            <div>
              <span className="tag">Booking Office</span>
              <a href="tel:+12125551234">+1 (212) 555-1234</a>
            </div>
            <div>
              <span className="tag">Email</span>
              <a href="mailto:booking@carolboys.com">booking@carolboys.com</a>
            </div>
          </div>
        </div>
        <form
          className="contact-form"
          action="https://formspree.io/f/xwkgqvnk"
          method="POST"
          target="_blank"
          rel="noopener noreferrer"
        >
          <label>
            Event Contact
            <input name="name" type="text" placeholder="Your name" required />
          </label>
          <label>
            Email Address
            <input name="email" type="email" placeholder="you@example.com" required />
          </label>
          <label>
            Event Date
            <input name="date" type="date" required />
          </label>
          <label>
            Venue or City
            <input name="location" type="text" placeholder="City, Venue" required />
          </label>
          <label className="span-2">
            Tell us about your event
            <textarea
              name="details"
              rows={4}
              placeholder="Guest count, vibe, must-hear songs..."
              required
            />
          </label>
          <button className="button" type="submit">
            Send Booking Request
          </button>
        </form>
      </div>
    </section>
  );
}
