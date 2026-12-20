import { PROCESS_STEPS } from "../data/riteTimeData";

export function HowItWorksSection() {
  return (
    <section className="bg-white py-20 sm:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
          Getting Started Is Simple.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="border-t-2 border-electric bg-lightGray p-6 space-y-2"
            >
              <div className="font-display text-xs font-extrabold tracking-widest text-electric">
                {step.number}
              </div>
              <h3 className="font-display text-lg font-bold text-navy">
                {step.title}
              </h3>
              <p className="text-sm text-charcoal/80 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}