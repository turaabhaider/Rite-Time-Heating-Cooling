import { ArrowUpRight, MapPin } from "lucide-react";
import { BASE_AREA, MAPQUEST_URL, YELP_URL } from "../data/riteTimeData";

export function LocationPresenceSection() {
  return (
    <section className="bg-white py-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
            Serving the San Diego Area.
          </h2>
          <p className="inline-flex items-center gap-2 text-sm text-charcoal/85">
            <MapPin className="w-4 h-4 text-electric" />
            <span>
              Rite Time Heating &amp; Cooling · {BASE_AREA} (general base-area
              reference; no street address published)
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={YELP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-navy hover:bg-charcoal text-white font-display text-xs font-bold uppercase tracking-wider px-5 py-3.5 rounded-sm transition-colors"
          >
            VIEW YELP PROFILE
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href={MAPQUEST_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 border border-navy text-navy hover:bg-lightGray font-display text-xs font-bold uppercase tracking-wider px-5 py-3.5 rounded-sm transition-colors"
          >
            VIEW BUSINESS LISTING
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}