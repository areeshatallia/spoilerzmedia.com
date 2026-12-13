import { Instagram } from 'lucide-react';
import { AGENCY_CONTACT } from '../data/agencyData';
import { BrandMark } from './BrandMark';

const FOOTER_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#111111] text-[#F4F4EF] border-t border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <a href="#top" className="inline-flex items-center" aria-label="Spoilerz.Media home">
              <BrandMark tone="dark" />
            </a>
            <p className="text-xs sm:text-sm font-semibold text-[#B7D400]">
              {AGENCY_CONTACT.tagline} · Based in Islamabad. Working Worldwide.
            </p>
            <p className="text-xs sm:text-sm text-[#F4F4EF]/70">
              {AGENCY_CONTACT.fullAddress}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#F4F4EF]/80"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#B7D400] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#F4F4EF]/65">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={AGENCY_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#F4F4EF]/85 hover:text-[#B7D400] transition-colors w-fit"
            >
              <Instagram className="w-4 h-4 text-[#B7D400]" />
              <span>{AGENCY_CONTACT.instagramHandle}</span>
            </a>

            <a
              href={`tel:+${AGENCY_CONTACT.whatsappNumberRaw}`}
              className="text-[#F4F4EF]/85 hover:text-[#B7D400] transition-colors tabular-nums"
            >
              WhatsApp: {AGENCY_CONTACT.whatsappDisplay}
            </a>
          </div>

          <p>
            &copy; {new Date().getFullYear()} {AGENCY_CONTACT.domain} ({AGENCY_CONTACT.legalName}). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
