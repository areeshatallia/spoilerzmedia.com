import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/agencyData';

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(
        "Hi Spoilerz.Media! I'm interested in your creative and digital services."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Spoilerz.Media on WhatsApp"
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#B7D400] text-[#111111] font-semibold text-sm shadow-lg border border-[#111111]/15 hover:bg-[#CBEB00] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
