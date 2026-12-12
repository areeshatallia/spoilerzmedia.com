import {
  ArrowUpRight,
  Globe,
  LayoutGrid,
  Palette,
  Printer,
  Sparkles,
  Video,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/agencyData';

interface ServicesProps {
  onSelectService: (serviceLabel: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#111111]';
  switch (name) {
    case 'sparkles':
      return <Sparkles className={iconClass} />;
    case 'video':
      return <Video className={iconClass} />;
    case 'layout':
      return <LayoutGrid className={iconClass} />;
    case 'palette':
      return <Palette className={iconClass} />;
    case 'printer':
      return <Printer className={iconClass} />;
    case 'globe':
      return <Globe className={iconClass} />;
  }
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="py-16 sm:py-24 bg-[#F4F4EF] border-b border-black/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#111111]/60 mb-2">
              One-Window Capabilities
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#111111] [text-wrap:balance]">
              Everything your business needs to launch, advertise, and sell
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#111111]/70 max-w-sm">
            No juggling five disconnected freelancers. Script, video, AI ads, design, print, and web delivery—executed under one roof for global brands.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {SERVICES.map((service, index) => {
            // Give top 2 marquee video/AI capabilities wider 6-col presence on desktop; next 4 occupy asymmetric 6/6 or 4/4/4 spans
            const desktopSpan =
              index < 2
                ? 'lg:col-span-6'
                : index === 2 || index === 5
                  ? 'lg:col-span-5'
                  : 'lg:col-span-7';

            return (
              <article
                key={service.id}
                className={`group rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 border ${desktopSpan} ${
                  service.featured
                    ? 'bg-[#111111] text-[#F4F4EF] border-[#111111]'
                    : 'bg-white text-[#111111] border-black/10 hover:border-black/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        service.featured ? 'bg-[#B7D400]' : 'bg-[#F4F4EF] border border-black/8'
                      }`}
                    >
                      <ServiceIcon name={service.iconName} />
                    </div>

                    <span
                      className={`text-xs font-medium tabular-nums ${
                        service.featured ? 'text-[#B7D400]' : 'text-[#111111]/45'
                      }`}
                    >
                      {service.number}
                    </span>
                  </div>

                  <h3
                    className={`font-display font-bold text-xl sm:text-2xl tracking-tight ${
                      service.featured ? 'text-[#F4F4EF]' : 'text-[#111111]'
                    }`}
                  >
                    {service.number}. {service.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm sm:text-base leading-relaxed ${
                      service.featured ? 'text-[#F4F4EF]/80' : 'text-[#111111]/75'
                    }`}
                  >
                    {service.summary}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-5 border-t flex items-center justify-between gap-4 ${
                    service.featured ? 'border-white/12' : 'border-black/8'
                  }`}
                >
                  <span
                    className={`text-xs ${
                      service.featured ? 'text-[#F4F4EF]/65' : 'text-[#111111]/55'
                    }`}
                  >
                    {service.deliverables}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className={`inline-flex items-center gap-1 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      service.featured
                        ? 'text-[#B7D400] hover:text-[#CBEB00]'
                        : 'text-[#111111] hover:text-[#111111]/70'
                    }`}
                  >
                    <span>Request Quote</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
