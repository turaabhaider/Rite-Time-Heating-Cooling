import { ArrowRight } from "lucide-react";
import { CORE_SERVICES } from "../data/riteTimeData";
import type { ServiceRequired } from "../types";

interface ServicesSectionProps {
  onSelectService: (service: ServiceRequired) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-lightGray py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="font-display text-xs font-bold tracking-[0.2em] text-electric uppercase">
            WHAT WE DO
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
            Complete Heating &amp; Cooling Services.
          </h2>
          <p className="text-charcoal/80 text-base sm:text-lg">
            From new system installations to repairs and ongoing maintenance,
            explore HVAC solutions for residential and commercial properties.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col justify-between hover:border-electric transition-colors"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-navy">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-navy/90 text-ice font-display text-xs font-bold px-2.5 py-1 rounded-sm">
                    {service.number}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-display text-lg font-bold text-navy">
                    {service.title}
                  </h3>
                  <p className="text-sm text-charcoal/80 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => onSelectService(service.serviceRequired)}
                  className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-electric hover:text-navy"
                >
                  Request Service
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}