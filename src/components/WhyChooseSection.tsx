import { Building2, Layers, MessageSquare, Users } from "lucide-react";

const VALUES = [
  {
    icon: Building2,
    title: "Residential & Commercial Experience",
    copy: "Services covering both home and business heating and cooling needs.",
  },
  {
    icon: Layers,
    title: "Multiple HVAC Solutions",
    copy: "Installation, replacement, repair, and maintenance in one service offering.",
  },
  {
    icon: MessageSquare,
    title: "Direct Communication",
    copy: "Customers can reach the company directly by phone or email.",
  },
  {
    icon: Users,
    title: "Customer-Focused Service",
    copy: "Make the customer experience and understanding of their HVAC needs central to the website.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="bg-navy text-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
          The Right Choice for Heating &amp; Cooling.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="bg-charcoal border border-white/10 p-6 rounded-sm space-y-3"
              >
                <Icon className="w-6 h-6 text-brightBlue" />
                <h3 className="font-display text-lg font-bold">{val.title}</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {val.copy}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}