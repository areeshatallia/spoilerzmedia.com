import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/agencyData';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Sleek Non-Sticky Top Announcement Bar */}
      <div className="bg-[#B7D400] text-[#111111] py-2 px-4 text-center text-xs sm:text-sm font-semibold tracking-tight">
        <p className="max-w-6xl mx-auto truncate">
          Spoilerz.Media — One Window Solution for All. · Based in Islamabad. Working Worldwide.
        </p>
      </div>

      {/* Sticky 3-Zone Header */}
      <header className="sticky top-0 z-40 bg-[#111111]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single clean wordmark */}
          <a
            href="#top"
            className="inline-flex items-center leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B7D400] rounded-sm whitespace-nowrap shrink-0"
            aria-label="Spoilerz.Media home"
          >
            <BrandMark tone="dark" />
          </a>

          {/* Zone 2: Clean single-line anchor links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#F4F4EF]/80"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#B7D400] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B7D400] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Lime WhatsApp Us CTA + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl(
                "Hi Spoilerz.Media! I'm interested in your creative and digital services."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold bg-[#B7D400] text-[#111111] rounded-md hover:bg-[#CBEB00] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7D400]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#F4F4EF] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B7D400]"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#111111] border-t border-white/10 px-4 py-4 space-y-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleMobileNav(item.href);
                }}
                className="block py-2.5 px-3 text-base font-medium text-[#F4F4EF] hover:text-[#B7D400] hover:bg-white/5 rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hi Spoilerz.Media! I'm interested in your creative and digital services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold bg-[#B7D400] text-[#111111] rounded-md hover:bg-[#CBEB00] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
