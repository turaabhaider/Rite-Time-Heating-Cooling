import {
  ArrowRight,
  Building2,
  MapPin,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { BASE_AREA, PHONE_DISPLAY, PHONE_HREF } from "../data/riteTimeData";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-white text-navy overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-200"
    >
      {/* Soft top-right ambient glow + subtle drafting grid */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-ice blur-3xl opacity-80" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #101B2D 1px, transparent 1px), linear-gradient(to bottom, #101B2D 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 space-y-6 animate-hero">
            <div className="inline-flex items-center gap-2 bg-ice border border-electric/25 text-electric font-display text-[11px] font-bold tracking-[0.18em] uppercase px-3.5 py-1.5 rounded-full">
              <MapPin className="w-3.5 h-3.5" />
              <span>SAN DIEGO HEATING &amp; COOLING</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.55rem] font-extrabold tracking-tight leading-[1.05] text-navy">
              Comfort Starts at the{" "}
              <span className="text-electric">Right Time.</span>
            </h1>

            <p className="text-charcoal/80 text-base sm:text-lg leading-relaxed max-w-xl">
              Professional heating and cooling solutions for homes and businesses
              across the San Diego area. From installation and replacement to
              repairs and maintenance, get HVAC service focused on your comfort.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-electric hover:bg-brightBlue text-white font-display text-sm font-bold px-6 py-4 rounded-sm shadow-md shadow-electric/20 transition-all"
              >
                REQUEST A QUOTE
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 bg-white hover:bg-lightGray border border-slate-300 text-navy font-display text-sm font-bold px-6 py-4 rounded-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-electric" />
                CALL {PHONE_DISPLAY}
              </a>
            </div>

            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-charcoal/50 pt-1">
              Prototype by Dixio for Rite Time Heating &amp; Cooling
            </p>
          </div>

          {/* Right Framed Showcase Image */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-sm border border-slate-200 shadow-2xl shadow-navy/10 bg-lightGray">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=85"
                  alt="Illustrative HVAC specialist servicing modern climate equipment"
                  className="w-full h-[360px] sm:h-[450px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 mt-4 sm:mt-0 bg-navy text-white px-5 py-4 rounded-sm shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-brightBlue">
                    THE RIGHT TIME FOR BETTER COMFORT
                  </div>
                  <div className="text-sm font-medium text-white/95 mt-0.5">
                    {BASE_AREA} &amp; Surrounding San Diego Area
                  </div>
                </div>
                <a
                  href="#services"
                  className="text-xs font-display font-bold uppercase tracking-wider text-ice hover:text-brightBlue shrink-0 inline-flex items-center gap-1"
                >
                  Services
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Trust Strip */}
        <div className="mt-14 lg:mt-20 grid sm:grid-cols-3 gap-4">
          <div className="bg-lightGray/70 border border-slate-200 px-5 py-4 rounded-sm flex items-center gap-3.5">
            <span className="w-10 h-10 rounded-sm bg-white border border-slate-200 text-electric flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </span>
            <div>
              <div className="font-display text-sm font-bold text-navy">
                Residential &amp; Commercial
              </div>
              <div className="text-xs text-charcoal/70">
                Homes &amp; business properties
              </div>
            </div>
          </div>

          <div className="bg-lightGray/70 border border-slate-200 px-5 py-4 rounded-sm flex items-center gap-3.5">
            <span className="w-10 h-10 rounded-sm bg-white border border-slate-200 text-electric flex items-center justify-center shrink-0">
              <Wrench className="w-5 h-5" />
            </span>
            <div>
              <div className="font-display text-sm font-bold text-navy">
                Installation &amp; Replacement
              </div>
              <div className="text-xs text-charcoal/70">
                New systems &amp; upgrades
              </div>
            </div>
          </div>

          <div className="bg-lightGray/70 border border-slate-200 px-5 py-4 rounded-sm flex items-center gap-3.5">
            <span className="w-10 h-10 rounded-sm bg-white border border-slate-200 text-electric flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <div className="font-display text-sm font-bold text-navy">
                Repair &amp; Maintenance
              </div>
              <div className="text-xs text-charcoal/70">
                Ongoing system care
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}