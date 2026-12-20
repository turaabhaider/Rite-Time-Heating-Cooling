import { Mail, Phone } from "lucide-react";
import { EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from "../data/riteTimeData";

export function FinalCtaSection() {
  return (
    <section className="relative bg-navy text-white py-20 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-5">
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold">
          Ready to Get Your HVAC Needs Taken Care Of?
        </h2>
        <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto">
          Connect with Rite Time Heating &amp; Cooling to discuss your
          residential or commercial heating and cooling requirements.
        </p>
        <div className="flex flex-wrap justify-center gap-3.5 pt-2">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 bg-electric hover:bg-brightBlue text-white font-display text-sm font-bold px-7 py-4 rounded-sm transition-colors"
          >
            <Phone className="w-4 h-4" />
            CALL NOW — {PHONE_DISPLAY}
          </a>
          <a
            href={EMAIL_HREF}
            className="inline-flex items-center gap-2 border border-white/40 hover:border-ice text-white font-display text-sm font-bold px-7 py-4 rounded-sm transition-colors"
          >
            <Mail className="w-4 h-4 text-ice" />
            EMAIL OUR TEAM
          </a>
        </div>
      </div>
    </section>
  );
}