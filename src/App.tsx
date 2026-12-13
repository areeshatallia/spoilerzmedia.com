import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Packages } from './components/Packages';
import { Portfolio } from './components/Portfolio';
import { ProcessAndAbout } from './components/ProcessAndAbout';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { VideoModal, type VideoModalPayload } from './components/VideoModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import type { HeroReelFrame, PortfolioItem } from './data/agencyData';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const [activeVideo, setActiveVideo] = useState<VideoModalPayload | null>(null);

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectAndScrollToQuote = (serviceOrPackage?: string) => {
    if (serviceOrPackage) {
      setPreselectedService(serviceOrPackage);
    }
    scrollToSection('#contact');
    window.setTimeout(() => {
      const nameInput = document.getElementById('enquiry-name');
      if (nameInput) {
        nameInput.focus({ preventScroll: true });
      }
    }, 350);
  };

  const handleOpenHeroReel = (frame: HeroReelFrame) => {
    setActiveVideo({
      title: frame.title,
      subtitle: `${frame.label} · ${frame.location}`,
      videoSrc: frame.videoSrc,
      videoFallbacks: frame.videoFallbacks,
      outcome: frame.outcome,
      formatLabel: frame.category,
    });
  };

  const handleOpenPortfolioVideo = (item: PortfolioItem) => {
    if (!item.videoSrc) return;
    setActiveVideo({
      title: item.title,
      subtitle: `${item.client} · ${item.location} · ${item.duration}`,
      videoSrc: item.videoSrc,
      outcome: item.outcome,
      formatLabel: item.format,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F4EF] text-[#111111]">
      <Navbar />

      <main className="flex-1">
        <Hero
          onGetQuote={() => handleSelectAndScrollToQuote()}
          onExplorePortfolio={() => scrollToSection('#portfolio')}
          onOpenReelModal={handleOpenHeroReel}
        />
        <Services onSelectService={handleSelectAndScrollToQuote} />
        <Packages onBookPackage={handleSelectAndScrollToQuote} />
        <Portfolio
          onBookSimilar={handleSelectAndScrollToQuote}
          onOpenVideo={handleOpenPortfolioVideo}
        />
        <Testimonials />
        <ProcessAndAbout />
        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer />
      <WhatsAppFloat />

      <VideoModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
        onBookSimilar={handleSelectAndScrollToQuote}
      />
    </div>
  );
}
