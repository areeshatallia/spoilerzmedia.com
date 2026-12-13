import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { AGENCY_CONTACT, buildWhatsAppUrl } from '../data/agencyData';

interface ContactSectionProps {
  preselectedService: string;
}

const SERVICE_OPTIONS = [
  'Video Production (Camera, Drone, AI, Reels & Promos)',
  'Graphic Design (Logos, Branding, Shirts, Mugs & More)',
  'Printing (Panaflex, Acrylic Boards, Wall & See-Through Sheets, Shirts)',
  'Web Development',
  'Game Development',
  'Digital Marketing (Social Media Content & Management)',
  'Short Promo Video / Reel (15 seconds)',
  'Commercial Spot (Starter — 25 seconds)',
  'Commercial Spot (Growth — 40 seconds)',
  'Brand Showcase Film (Pro — 1 minute)',
  'Graphic Design & Print Kit',
  'Combined Growth Package (Video + Design + Print + Marketing)',
];

interface FormValues {
  name: string;
  phone: string;
  business: string;
  service: string;
  message: string;
  honeypot: string;
  humanCheck: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    business: '',
    service: SERVICE_OPTIONS[2],
    message: '',
    honeypot: '',
    humanCheck: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    const match = SERVICE_OPTIONS.find(
      (opt) =>
        opt.toLowerCase().includes(preselectedService.toLowerCase()) ||
        preselectedService.toLowerCase().includes(opt.toLowerCase())
    );
    setValues((prev) => ({
      ...prev,
      service: match || preselectedService,
    }));
  }, [preselectedService]);

  const validatePhone = (raw: string) => {
    const cleaned = raw.replace(/[\s\-()]/g, '');
    return /^\+?\d{10,15}$/.test(cleaned);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (values.honeypot.trim() !== '') {
      setSubmittedData(values);
      return;
    }

    if (!values.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!validatePhone(values.phone)) {
      setErrorMsg(
        'Please enter a valid phone or WhatsApp number (e.g., 0300 1234567 or +92 300 1234567).'
      );
      return;
    }

    if (!values.business.trim()) {
      setErrorMsg('Please enter your business or brand name.');
      return;
    }

    if (values.humanCheck.trim() !== '7') {
      setErrorMsg('Please solve the quick spam check (3 + 4 = 7).');
      return;
    }

    setSubmittedData({ ...values });
  };

  const whatsAppSummaryUrl = submittedData
    ? buildWhatsAppUrl(
        `Hi Spoilerz.Media! New Project Enquiry:\nFull Name: ${submittedData.name}\nBusiness: ${submittedData.business}\nPhone/WhatsApp: ${submittedData.phone}\nService Interested In: ${submittedData.service}\nProject Message: ${submittedData.message || 'Please share next steps.'}`
      )
    : buildWhatsAppUrl();

  const mailtoUrl = submittedData
    ? `mailto:${AGENCY_CONTACT.emailDisplay}?subject=${encodeURIComponent(
        `New Enquiry: ${submittedData.business} — ${submittedData.service}`
      )}&body=${encodeURIComponent(
        `Full Name: ${submittedData.name}\nPhone/WhatsApp: ${submittedData.phone}\nBusiness Name: ${submittedData.business}\nService Interested In: ${submittedData.service}\n\nProject Message:\n${submittedData.message}`
      )}`
    : `mailto:${AGENCY_CONTACT.emailDisplay}`;

  const activeServiceOptions = SERVICE_OPTIONS.includes(values.service)
    ? SERVICE_OPTIONS
    : [values.service, ...SERVICE_OPTIONS];

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F4F4EF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#111111]/60 mb-2">
            Start Your Project
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#111111] [text-wrap:balance]">
            Send your brief or message us directly on WhatsApp
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Working Enquiry Form */}
          <div className="lg:col-span-7 rounded-xl bg-white border border-black/10 p-6 sm:p-8">
            {submittedData ? (
              <div className="py-6 space-y-5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111]">
                  <CheckCircle2 className="w-5 h-5 text-[#7D9200]" />
                  <span>Enquiry Confirmed</span>
                </div>

                <h3 className="font-display font-bold text-2xl text-[#111111]">
                  Thank you, {submittedData.name}. Your brief for {submittedData.business} is ready.
                </h3>

                <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                  Send this summary directly to our global studio desk via WhatsApp or email for an immediate response.
                </p>

                <div className="rounded-lg bg-[#F4F4EF] border border-black/8 p-4 text-sm space-y-1.5">
                  <p>
                    <span className="font-semibold">Service:</span> {submittedData.service}
                  </p>
                  <p>
                    <span className="font-semibold">Phone:</span> {submittedData.phone}
                  </p>
                  {submittedData.message && (
                    <p>
                      <span className="font-semibold">Message:</span> {submittedData.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsAppSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#B7D400] text-[#111111] rounded-md hover:bg-[#CBEB00] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp Now</span>
                  </a>

                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#111111] text-[#F4F4EF] rounded-md hover:bg-[#262626] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="text-sm font-medium text-[#111111]/70 underline underline-offset-4 hover:text-[#111111] cursor-pointer ml-1"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Hidden Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="company_website">Website</label>
                  <input
                    id="company_website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.honeypot}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, honeypot: e.target.value }))
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-[#111111] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      placeholder="e.g. Hamza Qureshi"
                      value={values.name}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4EF]/60 border border-black/15 rounded-md text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:border-[#111111] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-[#111111] mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      placeholder="+92 313 0500606"
                      value={values.phone}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4EF]/60 border border-black/15 rounded-md text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:border-[#111111] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-business"
                      className="block text-sm font-semibold text-[#111111] mb-1.5"
                    >
                      Business Name *
                    </label>
                    <input
                      id="enquiry-business"
                      type="text"
                      required
                      placeholder="e.g. Buns & Ember"
                      value={values.business}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, business: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4EF]/60 border border-black/15 rounded-md text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:border-[#111111] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-sm font-semibold text-[#111111] mb-1.5"
                    >
                      Service Interested In *
                    </label>
                    <select
                      id="enquiry-service"
                      value={values.service}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4EF]/60 border border-black/15 rounded-md text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors"
                    >
                      {activeServiceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-[#111111] mb-1.5"
                  >
                    Project Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    placeholder="Tell us about your brand, deliverables, and target launch timeline..."
                    value={values.message}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4EF]/60 border border-black/15 rounded-md text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:border-[#111111] focus:bg-white transition-colors resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
                  <div className="w-full sm:w-52">
                    <label
                      htmlFor="enquiry-spam-check"
                      className="block text-xs font-semibold text-[#111111]/75 mb-1.5"
                    >
                      Spam Check: 3 + 4 = ? *
                    </label>
                    <input
                      id="enquiry-spam-check"
                      type="text"
                      inputMode="numeric"
                      required
                      placeholder="Enter answer"
                      value={values.humanCheck}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, humanCheck: e.target.value }))
                      }
                      className="w-full px-3.5 py-2 text-sm bg-[#F4F4EF]/60 border border-black/15 rounded-md text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:border-[#111111] focus:bg-white transition-colors tabular-nums"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#B7D400] text-[#111111] rounded-md hover:bg-[#CBEB00] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Enquiry</span>
                  </button>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5"
                  >
                    {errorMsg}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Right: Direct WhatsApp, Email, Address & Dark-Styled Google Map */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl bg-[#111111] text-[#F4F4EF] p-6 sm:p-7">
              <p className="text-xs font-medium text-[#B7D400] mb-2">
                Click-to-WhatsApp Desk
              </p>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F4F4EF]">
                Direct WhatsApp &amp; Email
              </h3>
              <p className="mt-2 text-sm text-[#F4F4EF]/75 leading-relaxed">
                Coming from Instagram? Tap below to message our team directly with a pre-filled brief.
              </p>

              <a
                href={buildWhatsAppUrl(
                  "Hi Spoilerz.Media! I'm interested in your creative and digital services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#B7D400] text-[#111111] rounded-md hover:bg-[#CBEB00] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us Now</span>
              </a>

              <div className="mt-5 pt-5 border-t border-white/10 space-y-2.5 text-sm text-[#F4F4EF]/80">
                <a
                  href={`tel:+${AGENCY_CONTACT.whatsappNumberRaw}`}
                  className="flex items-center gap-2.5 hover:text-[#B7D400] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#B7D400] shrink-0" />
                  <span>{AGENCY_CONTACT.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${AGENCY_CONTACT.emailDisplay}`}
                  className="flex items-center gap-2.5 hover:text-[#B7D400] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#B7D400] shrink-0" />
                  <span>{AGENCY_CONTACT.emailDisplay}</span>
                </a>
                <a
                  href={AGENCY_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#B7D400] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#B7D400] shrink-0" />
                  <span>{AGENCY_CONTACT.instagramHandle}</span>
                </a>
              </div>
            </div>

            {/* Office Address + Embedded Dark-Styled Google Map */}
            <div className="rounded-xl bg-[#111111] text-[#F4F4EF] border border-white/10 overflow-hidden">
              <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-[#B7D400]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#F4F4EF]">
                      Based in Islamabad. Working Worldwide.
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F4F4EF]/75 mt-1">
                      {AGENCY_CONTACT.fullAddress}
                    </p>
                  </div>
                </div>

                <a
                  href={AGENCY_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white/10 text-[#F4F4EF] rounded-md hover:bg-[#B7D400] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="relative h-48 w-full bg-[#191916] border-t border-white/10">
                <iframe
                  title="Spoilerz.Media — J7 Mall, MVHS D-17, Islamabad, 46000, Pakistan"
                  src={AGENCY_CONTACT.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 grayscale invert-[92%] contrast-[110%] opacity-85"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
