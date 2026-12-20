import {
  BASE_AREA,
  EMAIL_ADDRESS,
  EMAIL_HREF,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  YELP_URL,
} from "../data/riteTimeData";

export function Footer() {
  return (
    <footer className="bg-navy text-white/85 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        <div className="space-y-2.5">
          <div className="font-display text-base font-extrabold tracking-wider text-white">
            RITE TIME HEATING &amp; COOLING
          </div>
          <p className="text-sm leading-relaxed">
            Residential and commercial heating and cooling installation,
            replacement, repair, and maintenance in the San Diego area.
          </p>
        </div>

        <div>
          <h3 className="font-display text-xs font-bold uppercase tracking-widest text-white mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-ice">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 text-sm">
          <h3 className="font-display text-xs font-bold uppercase tracking-widest text-white mb-3">
            Contact Details
          </h3>
          <a href={PHONE_HREF} className="block hover:text-ice">
            {PHONE_DISPLAY}
          </a>
          <a href={EMAIL_HREF} className="block hover:text-ice">
            {EMAIL_ADDRESS}
          </a>
          <p>{BASE_AREA}</p>
          <a
            href={YELP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-block text-ice underline pt-1"
          >
            Yelp Business Profile
          </a>
        </div>
      </div>

      <div className="bg-charcoal py-4 px-5 sm:px-8 text-xs text-white/75">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © 2026 Rite Time Heating &amp; Cooling. All Rights Reserved.
          </span>
          <span>THE RIGHT TIME FOR BETTER COMFORT.</span>
        </div>
      </div>
    </footer>
  );
}