import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { SoundSection } from './components/SoundSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <EventsSection />
        <SoundSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
