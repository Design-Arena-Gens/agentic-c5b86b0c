import Image from 'next/image';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
    alt: 'Carolers performing in a warmly lit atrium',
    caption: 'Atrium light show with cascading snow projections.'
  },
  {
    src: 'https://images.unsplash.com/photo-1544986581-efac024faf62?auto=format&fit=crop&w=900&q=80',
    alt: 'Singers harmonizing outdoors with string lights',
    caption: 'Winter garden performance with acoustic quartet accompaniment.'
  },
  {
    src: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80',
    alt: 'Holiday gala with performers on stage',
    caption: 'Corporate gala headliners at the Emerald Ballroom.'
  },
  {
    src: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80',
    alt: 'Holiday gala with performers on stage',
    caption: 'Corporate gala headliners at the Emerald Ballroom.'
  },
  {
    src: 'https://images.unsplash.com/photo-1489515217839-03b1173d9283?auto=format&fit=crop&w=900&q=80',
    alt: 'Carolers greeting guests',
    caption: 'Lobby welcome featuring our mobile quartet.'
  }
];

export function GallerySection() {
  return (
    <section id="gallery" className="gallery-section">
      <div className="section-content">
        <span className="eyebrow">Scenes from the Season</span>
        <h2 className="section-title">Moments that shimmer long after the final chord.</h2>
        <div className="grid-gallery">
          {galleryImages.map((image) => (
            <figure key={image.src} className="gallery-card glass-panel">
              <Image
                src={image.src}
                alt={image.alt}
                width={720}
                height={900}
                sizes="(max-width: 768px) 100vw, 480px"
                className="gallery-image"
              />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
