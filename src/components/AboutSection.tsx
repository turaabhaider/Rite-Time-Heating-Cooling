import { ArrowRight } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <div className="overflow-hidden border border-slate-200 rounded-sm bg-lightGray">
            <img
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80"
              alt="Illustrative HVAC technician inspecting commercial climate equipment"
              loading="lazy"
              className="w-full h-[400px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <p className="font-display text-xs font-bold tracking-[0.2em] text-electric uppercase">
            ABOUT RITE TIME
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy leading-tight">
            Heating &amp; Cooling Solutions Built Around Your Comfort.
          </h2>
          <p className="text-charcoal/85 text-base leading-relaxed">
            Rite Time Heating &amp; Cooling provides residential and commercial
            heating and cooling services in the San Diego area. Whether you need
            a new HVAC installation, system replacement, repair, or ongoing
            maintenance, the company offers solutions for your heating and
            cooling needs.
          </p>

          <div className="bg-ice border-l-4 border-electric p-5 rounded-sm font-display text-lg font-bold text-navy">
            Your Comfort. Our Priority. The Right Time.
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-navy hover:bg-charcoal text-white font-display text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-sm transition-colors"
          >
            GET IN TOUCH
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}