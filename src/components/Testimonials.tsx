import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/agencyData';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-[#F4F4EF] border-b border-black/8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#111111]/60 mb-2">
              Client Testimonials
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#111111] [text-wrap:balance]">
              Trusted by ambitious brands, hospitality groups, and founders worldwide
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#111111]/70 max-w-sm">
            Measured outcomes from international clients that switched to our one-window video, graphic design, printing, and digital production workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="rounded-xl bg-white border border-black/10 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <p className="font-display font-bold text-base sm:text-lg text-[#111111] tracking-tight tabular-nums">
                    {item.metric}
                  </p>
                  <Quote
                    className="w-5 h-5 text-[#B7D400] shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <p className="text-sm sm:text-base text-[#111111]/85 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-7 pt-5 border-t border-black/8">
                <p className="font-display font-bold text-sm sm:text-base text-[#111111]">
                  {item.name}
                </p>
                <p className="text-xs sm:text-sm text-[#111111]/65 mt-0.5">
                  {item.role}, {item.business} · {item.location}
                </p>
                <p className="text-xs text-[#111111]/50 mt-1">
                  Project: {item.serviceUsed}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
