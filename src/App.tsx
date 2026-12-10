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
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');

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

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F4EF] text-[#111111]">
      <Navbar />

      <main className="flex-1">
        <Hero
          onGetQuote={() => handleSelectAndScrollToQuote()}
          onExplorePortfolio={() => scrollToSection('#portfolio')}
        />
        <Services onSelectService={handleSelectAndScrollToQuote} />
        <Packages onBookPackage={handleSelectAndScrollToQuote} />
        <Portfolio onBookSimilar={handleSelectAndScrollToQuote} />
        <Testimonials />
        <ProcessAndAbout />
        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
