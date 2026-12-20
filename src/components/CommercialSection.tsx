import { ArrowRight, Check } from "lucide-react";

interface CommercialSectionProps {
  onRequestCommercial: () => void;
}

const HIGHLIGHTS = [
  "Commercial HVAC Installation",
  "Commercial System Replacement",
  "HVAC Repair",
  "HVAC Maintenance",
];

export function CommercialSection({
  onRequestCommercial,
}: CommercialSectionProps) {
  return (
    <section
      id="commercial"
      className="bg-lightGray py-20 sm:py-24 border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
            alt="Illustrative commercial building exterior"
            loading="lazy"
            className="w-full h-[380px] sm:h-[460px] object-cover rounded-sm border border-slate-200"
          />
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
          <p className="font-display text-xs font-bold tracking-[0.2em] text-electric uppercase">
            COMMERCIAL HVAC
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
            Reliable Climate Solutions for Your Business.
          </h2>
          <p className="text-charcoal/85 leading-relaxed">
            Rite Time Heating &amp; Cooling also provides commercial heating and
            cooling installation, replacement, repair, and maintenance services.
          </p>

          <ul className="grid sm:grid-cols-2 gap-3 pt-1">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 bg-white border border-slate-200 px-4 py-3 rounded-sm text-sm font-medium text-navy"
              >
                <Check className="w-4 h-4 text-electric shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onRequestCommercial}
            className="inline-flex items-center gap-2 bg-navy hover:bg-charcoal text-white font-display text-xs font-bold uppercase tracking-wider px-6 py-4 rounded-sm transition-colors"
          >
            DISCUSS YOUR COMMERCIAL HVAC NEEDS
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}