import { Check } from 'lucide-react';
import { AGENCY_CONTACT, PROCESS_STEPS } from '../data/agencyData';

const WHY_CHOOSE_POINTS = [
  'Single team for reels, AI ads, design, printing, and web',
  'Consistent brand identity from Instagram feed to storefront panaflex',
  'Fast 48–72h AI commercial delivery with transparent PKR rates',
  'Dedicated studio office in J7 Building, D-17/2 for in-person meetings',
];

export function ProcessAndAbout() {
  return (
    <section
      id="process"
      className="py-16 sm:py-24 bg-[#EAEAE2] border-b border-black/8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-20">
        {/* How We Work: 4-Step Workflow Timeline */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#111111]/60 mb-2">
                How We Work
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#111111] [text-wrap:balance]">
                From brief to final delivery in four clear steps
              </h2>
            </div>

            <p className="text-sm font-semibold text-[#111111] tabular-nums">
              Clear terms: 50% advance · 50% on completion
            </p>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className="relative rounded-xl bg-[#F4F4EF] border border-black/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#111111] text-[#B7D400] font-display font-bold tabular-nums">
                      {step.number}
                    </span>
                    <span className="font-semibold text-[#111111]/70">
                      {step.timing}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#111111]/75 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {idx < PROCESS_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block absolute top-10 -right-5 w-5 h-px bg-black/20"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* About Us & Why Choose Us */}
        <div
          id="about"
          className="rounded-xl bg-[#111111] text-[#F4F4EF] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium text-[#B7D400] mb-3">
              About Us &amp; Why Choose {AGENCY_CONTACT.legalName}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F4F4EF] [text-wrap:balance]">
              One-window creative partner eliminating the vendor runaround in Islamabad &amp; Rawalpindi
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#F4F4EF]/80 leading-relaxed max-w-2xl">
              Instead of chasing separate freelance videographers, designers, Saddar printers, and web developers, our in-house team at Office No. 123, J7 Building (MVHS D-17/2) handles your entire campaign under one roof—keeping your visuals sharp, fast, and aligned across every screen and storefront.
            </p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#F4F4EF]/85">
              {WHY_CHOOSE_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 text-[#B7D400] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-[#1A1A17] border border-white/10 p-4 sm:p-5">
              <p className="text-xs text-[#F4F4EF]/60">Studio Model</p>
              <p className="mt-1 font-display font-bold text-lg text-[#F4F4EF]">
                One Window
              </p>
              <p className="mt-1 text-xs text-[#F4F4EF]/70">
                Video, AI ads, print &amp; web in-house
              </p>
            </div>
            <div className="rounded-lg bg-[#1A1A17] border border-white/10 p-4 sm:p-5">
              <p className="text-xs text-[#F4F4EF]/60">Payment Split</p>
              <p className="mt-1 font-display font-bold text-lg text-[#B7D400] tabular-nums">
                50% / 50%
              </p>
              <p className="mt-1 text-xs text-[#F4F4EF]/70">
                50% advance, 50% on final delivery
              </p>
            </div>
            <div className="col-span-2 rounded-lg bg-[#1A1A17] border border-white/10 p-4 sm:p-5">
              <p className="text-xs text-[#F4F4EF]/60">Islamabad Studio Address</p>
              <p className="mt-1 font-display font-semibold text-sm sm:text-base text-[#F4F4EF]">
                {AGENCY_CONTACT.fullAddress}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
