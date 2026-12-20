import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import {
  BASE_AREA,
  EMAIL_ADDRESS,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "../data/riteTimeData";
import type { PropertyType, ServiceRequired } from "../types";

interface ContactSectionProps {
  selectedProperty: PropertyType;
  selectedService: ServiceRequired;
}

export function ContactSection({
  selectedProperty,
  selectedService,
}: ContactSectionProps) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    propertyType: selectedProperty,
    serviceRequired: selectedService,
    description: "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      propertyType: selectedProperty,
      serviceRequired: selectedService,
    }));
  }, [selectedProperty, selectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());

    if (
      !form.fullName.trim() ||
      !form.phone.trim() ||
      !emailValid ||
      !form.description.trim()
    ) {
      setError(
        "Please complete all required fields, including a valid email address and project description."
      );
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
  };

  const mailtoDraft = `${EMAIL_HREF}?subject=${encodeURIComponent(
    `HVAC Quote Request — ${form.propertyType} ${form.serviceRequired}`
  )}&body=${encodeURIComponent(
    `Name: ${form.fullName}\nPhone: ${form.phone}\nEmail: ${form.email}\nProperty Type: ${form.propertyType}\nService Required: ${form.serviceRequired}\n\nDetails:\n${form.description}`
  )}`;

  return (
    <section id="contact" className="bg-lightGray py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy leading-tight">
            Let&apos;s Find the Right HVAC Solution.
          </h2>
          <p className="text-charcoal/85 leading-relaxed">
            Have a heating or cooling project in mind? Get in touch with Rite
            Time Heating &amp; Cooling to discuss your requirements.
          </p>

          <div className="bg-white border border-slate-200 p-6 rounded-sm space-y-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-electric">
                CALL US
              </div>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 font-display text-lg font-extrabold text-navy hover:text-electric mt-1"
              >
                <Phone className="w-4 h-4 text-electric" />
                {PHONE_DISPLAY}
              </a>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-electric">
                EMAIL US
              </div>
              <a
                href={EMAIL_HREF}
                className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-electric mt-1"
              >
                <Mail className="w-4 h-4 text-electric" />
                {EMAIL_ADDRESS}
              </a>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-electric">
                SERVICE AREA
              </div>
              <p className="inline-flex items-start gap-2 text-sm text-charcoal/85 mt-1">
                <MapPin className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                <span>
                  {BASE_AREA} and the surrounding San Diego area, subject to
                  service availability.
                </span>
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 rounded-sm space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rt-name"
                className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="rt-name"
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full bg-lightGray border border-slate-300 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-electric"
              />
            </div>

            <div>
              <label
                htmlFor="rt-phone"
                className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
              >
                Phone Number *
              </label>
              <input
                id="rt-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-lightGray border border-slate-300 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-electric"
              />
            </div>

            <div>
              <label
                htmlFor="rt-email"
                className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
              >
                Email Address *
              </label>
              <input
                id="rt-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-lightGray border border-slate-300 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-electric"
              />
            </div>

            <div>
              <label
                htmlFor="rt-property"
                className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
              >
                Property Type
              </label>
              <select
                id="rt-property"
                value={form.propertyType}
                onChange={(e) =>
                  setForm({
                    ...form,
                    propertyType: e.target.value as PropertyType,
                  })
                }
                className="w-full bg-lightGray border border-slate-300 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-electric"
              >
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="rt-service"
              className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
            >
              Service Required
            </label>
            <select
              id="rt-service"
              value={form.serviceRequired}
              onChange={(e) =>
                setForm({
                  ...form,
                  serviceRequired: e.target.value as ServiceRequired,
                })
              }
              className="w-full bg-lightGray border border-slate-300 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-electric"
            >
              <option value="Installation">Installation</option>
              <option value="Replacement">Replacement</option>
              <option value="Repair">Repair</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="rt-desc"
              className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
            >
              Project or HVAC Issue Description *
            </label>
            <textarea
              id="rt-desc"
              rows={4}
              required
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full bg-lightGray border border-slate-300 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-electric"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 p-3 rounded-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {submitted && (
            <div className="bg-ice border border-electric/40 p-4 rounded-sm text-sm text-navy space-y-2">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-electric shrink-0" />
                <span>Quote request validated — dispatch via email or phone:</span>
              </div>
              <p className="text-charcoal/85">
                No backend server is connected yet, so this form does not claim
                server delivery. Send your pre-filled draft to{" "}
                <a href={mailtoDraft} className="underline font-semibold">
                  {EMAIL_ADDRESS}
                </a>{" "}
                or call{" "}
                <a href={PHONE_HREF} className="underline font-semibold">
                  {PHONE_DISPLAY}
                </a>
                .
              </p>
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-electric hover:bg-brightBlue text-white font-display text-sm font-bold tracking-wide py-4 rounded-sm transition-colors"
          >
            REQUEST A QUOTE
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}