import {
  ArrowUpRight,
  Gamepad2,
  Globe,
  Megaphone,
  Palette,
  Printer,
  Video,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/agencyData';

interface ServicesProps {
  onSelectService: (serviceLabel: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#111111]';
  switch (name) {
    case 'video':
      return <Video className={iconClass} />;
    case 'palette':
      return <Palette className={iconClass} />;
    case 'printer':
      return <Printer className={iconClass} />;
    case 'globe':
      return <Globe className={iconClass} />;
    case 'gamepad':
      return <Gamepad2 className={iconClass} />;
    case 'megaphone':
      return <Megaphone className={iconClass} />;
  }
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="py-16 sm:py-24 bg-[#F4F4EF] border-b border-black/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#111111]/60 mb-2">
              One Window Solution for All.
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#111111] [text-wrap:balance]">
              Everything your brand needs under one roof
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#111111]/70 max-w-sm">
            From video production, graphic design, and printing to web, game development, and digital marketing—delivered with equal craft for clients worldwide.
          </p>
        </div>

        {/* Balanced 6-Service Grid — Equal Importance Across All Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 border bg-white text-[#111111] border-black/10 hover:border-[#111111]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#B7D400]">
                    <ServiceIcon name={service.iconName} />
                  </div>

                  <span className="text-xs font-medium tabular-nums text-[#111111]/50">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#111111]">
                  {service.number}. {service.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#111111]/75">
                  {service.summary}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-black/8 flex items-center justify-between gap-4">
                <span className="text-xs text-[#111111]/60">
                  {service.deliverables}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors text-[#111111] hover:text-[#111111]/70"
                >
                  <span>Request Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
