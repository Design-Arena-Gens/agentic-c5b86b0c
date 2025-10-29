const navItems = [
  { href: '#about', label: 'Our Story' },
  { href: '#events', label: 'Season Calendar' },
  { href: '#sound', label: 'The Sound' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Connect' }
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="section-content header-inner">
        <a className="brand" href="#top" aria-label="Carol Boys home">
          <span aria-hidden>Carol</span>
          <span aria-hidden className="brand-accent">
            Boys
          </span>
        </a>
        <nav aria-label="Primary">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="button secondary" href="#contact">
          Book a Performance
        </a>
      </div>
    </header>
  );
}
