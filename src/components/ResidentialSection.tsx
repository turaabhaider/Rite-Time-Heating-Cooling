import { ArrowRight, Check } from "lucide-react";

interface ResidentialSectionProps {
  onRequestResidential: () => void;
}

const HIGHLIGHTS = [
  "HVAC Installation",
  "System Replacement",
  "Heating & Cooling Repairs",
  "System Maintenance",
];

export function ResidentialSection({
  onRequestResidential,
}: ResidentialSectionProps) {
  return (
    <section id="residential" className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="font-display text-xs font-bold tracking-[0.2em] text-electric uppercase">
            RESIDENTIAL HVAC
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
            Comfort for Every Corner of Home.
          </h2>
          <p className="text-charcoal/85 leading-relaxed">
            Whether you are planning a new HVAC installation, replacing an
            existing system, or need help with repairs and maintenance, Rite Time
            Heating &amp; Cooling provides residential heating and cooling
            services in the San Diego area.
          </p>

          <ul className="grid sm:grid-cols-2 gap-3 pt-1">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 bg-lightGray border border-slate-200 px-4 py-3 rounded-sm text-sm font-medium text-navy"
              >
                <Check className="w-4 h-4 text-electric shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onRequestResidential}
            className="inline-flex items-center gap-2 bg-electric hover:bg-brightBlue text-white font-display text-xs font-bold uppercase tracking-wider px-6 py-4 rounded-sm transition-colors"
          >
            REQUEST RESIDENTIAL SERVICE
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="lg:col-span-6">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
            alt="Illustrative modern residential interior with comfortable climate design"
            loading="lazy"
            className="w-full h-[380px] sm:h-[460px] object-cover rounded-sm border border-slate-200"
          />
        </div>
      </div>
    </section>
  );
}