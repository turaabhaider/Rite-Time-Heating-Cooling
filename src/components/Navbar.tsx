import { useEffect, useState } from "react";
import { Flame, Menu, Phone, Snowflake, X } from "lucide-react";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF } from "../data/riteTimeData";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm"
          : "bg-white/80 backdrop-blur-md border-b border-slate-200/50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        {/* Stylish Geometric Brand Mark */}
        <a href="#home" className="flex items-center gap-3 shrink-0 group">
          <span className="w-10 h-10 bg-navy rounded-sm flex items-center justify-center shadow-sm shadow-navy/20 group-hover:bg-electric transition-colors">
            <Snowflake className="w-4 h-4 text-ice" />
            <Flame className="w-3.5 h-3.5 text-brightBlue -ml-1" />
          </span>
          <span className="font-display leading-none">
            <span className="block text-sm font-extrabold tracking-[0.14em] text-navy">
              RITE TIME
            </span>
            <span className="block text-[10px] font-bold tracking-[0.18em] text-electric mt-1 uppercase">
              HEATING &amp; COOLING
            </span>
          </span>
        </a>

        {/* Centered Pill Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1 bg-lightGray/90 border border-slate-200/80 px-2 py-1.5 rounded-full"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 text-xs font-display font-bold tracking-wide text-charcoal/85 hover:text-navy hover:bg-white rounded-full transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-2.5">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 bg-navy hover:bg-electric text-white font-display text-xs sm:text-sm font-bold px-4 sm:px-5 py-2.5 rounded-sm shadow-sm shadow-navy/15 transition-colors"
          >
            <Phone className="w-4 h-4 text-ice shrink-0" />
            <span className="hidden sm:inline">CALL</span>
            <span>{PHONE_DISPLAY}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 text-navy hover:bg-lightGray rounded-sm"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-4 space-y-1 shadow-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 text-sm font-display font-bold text-navy hover:bg-ice hover:text-electric rounded-sm transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}