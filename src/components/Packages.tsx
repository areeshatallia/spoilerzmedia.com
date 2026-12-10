import { useState } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { PACKAGES, buildWhatsAppUrl } from '../data/agencyData';

interface PackagesProps {
  onBookPackage: (packageLabel: string) => void;
}

export function Packages({ onBookPackage }: PackagesProps) {
  const [startingFromMode, setStartingFromMode] = useState(true);

  return (
    <section id="packages" className="py-16 sm:py-24 bg-[#F4F4EF] border-b border-black/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#111111]/60 mb-2">
              Transparent PKR Pricing
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#111111] [text-wrap:balance]">
              Simple production packages ready to book
            </h2>
          </div>

          <div
            role="group"
            aria-label="Pricing display mode"
            className="inline-flex items-center p-1 bg-black/6 rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setStartingFromMode(true)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                startingFromMode
                  ? 'bg-[#111111] text-[#F4F4EF]'
                  : 'text-[#111111]/70 hover:text-[#111111]'
              }`}
            >
              Starting From
            </button>
            <button
              type="button"
              onClick={() => setStartingFromMode(false)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !startingFromMode
                  ? 'bg-[#111111] text-[#F4F4EF]'
                  : 'text-[#111111]/70 hover:text-[#111111]'
              }`}
            >
              Fixed Rates
            </button>
          </div>
        </div>

        {/* 5 Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PACKAGES.map((pkg) => {
            const formattedPrice = pkg.pricePkr.toLocaleString('en-PK');
            const bookingLabel = `${pkg.name} (${pkg.duration} — PKR ${formattedPrice})`;

            return (
              <div
                key={pkg.id}
                className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between border ${
                  pkg.highlighted
                    ? 'bg-[#111111] text-[#F4F4EF] border-[#111111]'
                    : 'bg-white text-[#111111] border-black/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span
                      className={
                        pkg.highlighted
                          ? 'text-[#B7D400] font-semibold'
                          : 'text-[#111111]/60 font-medium'
                      }
                    >
                      {pkg.duration}
                    </span>
                    {pkg.highlighted && (
                      <span className="text-[#F4F4EF]/80 font-medium">Most Popular</span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display font-bold text-xl tracking-tight">
                    {pkg.name}
                  </h3>

                  <div className="mt-4">
                    {startingFromMode && (
                      <span
                        className={`block text-xs font-medium mb-0.5 ${
                          pkg.highlighted ? 'text-[#F4F4EF]/65' : 'text-[#111111]/55'
                        }`}
                      >
                        Starting From
                      </span>
                    )}
                    <span className="font-display font-extrabold text-3xl tracking-tight tabular-nums">
                      PKR {formattedPrice}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      pkg.highlighted ? 'text-[#F4F4EF]/80' : 'text-[#111111]/70'
                    }`}
                  >
                    {pkg.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            pkg.highlighted ? 'text-[#B7D400]' : 'text-[#111111]'
                          }`}
                        />
                        <span
                          className={
                            pkg.highlighted ? 'text-[#F4F4EF]/85' : 'text-[#111111]/80'
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-current/10 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onBookPackage(bookingLabel)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      pkg.highlighted
                        ? 'bg-[#B7D400] text-[#111111] hover:bg-[#CBEB00]'
                        : 'bg-[#111111] text-[#F4F4EF] hover:bg-[#262626]'
                    }`}
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Hi The Spoilers Media! I'd like to book the ${bookingLabel} package.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      pkg.highlighted
                        ? 'text-[#F4F4EF]/75 hover:text-[#B7D400]'
                        : 'text-[#111111]/70 hover:text-[#111111]'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Or Book on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlighted Full-Width Callout Banner for Combined Growth Packages */}
        <div className="mt-6 rounded-xl bg-[#111111] text-[#F4F4EF] p-6 sm:p-8 lg:p-10 border border-[#111111] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#B7D400] mb-2">
              Monthly Growth Retainers
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F4F4EF] [text-wrap:balance]">
              Combined Growth Packages (Posts + Reels + AI Ads)
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-[#F4F4EF]/80 leading-relaxed">
              Need a full monthly content engine for your restaurant, clinic, or retail brand in Islamabad or Rawalpindi? Combine feed posts, on-location reels, AI ads, and storefront printing into one discounted bundle.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onBookPackage('Combined Growth Package (Posts + Reels + AI Ads)')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#B7D400] text-[#111111] rounded-md hover:bg-[#CBEB00] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
