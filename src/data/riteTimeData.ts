import type { CoreServiceCard, ProcessStep } from "../types";

export const BUSINESS_NAME = "Rite Time Heating & Cooling";
export const BASE_AREA = "San Diego, CA 92105";
export const PHONE_DISPLAY = "(619) 909-1846";
export const PHONE_HREF = "tel:+16199091846";
export const EMAIL_ADDRESS = "ritetimehvac23@gmail.com";
export const EMAIL_HREF = "mailto:ritetimehvac23@gmail.com";
export const YELP_URL =
  "https://www.yelp.com/biz/rite-time-heating-and-cooling-san-diego";
export const MAPQUEST_URL =
  "https://www.mapquest.com/us/california/rite-time-heating-cooling-646168147";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Residential", href: "#residential" },
  { label: "Commercial", href: "#commercial" },
  { label: "Contact", href: "#contact" },
];

export const CORE_SERVICES: CoreServiceCard[] = [
  {
    id: "installation",
    number: "01",
    title: "HVAC Installation",
    serviceRequired: "Installation",
    description:
      "Professional heating and cooling system installation for residential and commercial properties.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80",
    alt: "Illustrative HVAC technician installing cooling equipment",
  },
  {
    id: "replacement",
    number: "02",
    title: "HVAC Replacement",
    serviceRequired: "Replacement",
    description:
      "Heating and cooling system replacement solutions for customers looking to replace existing equipment.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    alt: "Illustrative technical equipment replacement work",
  },
  {
    id: "repair",
    number: "03",
    title: "HVAC Repair",
    serviceRequired: "Repair",
    description:
      "HVAC repair services for heating and cooling system issues.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80",
    alt: "Illustrative HVAC diagnostic and repair inspection",
  },
  {
    id: "maintenance",
    number: "04",
    title: "HVAC Maintenance",
    serviceRequired: "Maintenance",
    description:
      "Maintenance services to help customers care for their heating and cooling systems.",
    image:
      "https://images.unsplash.com/photo-1635274605638-d44b1a082c05?auto=format&fit=crop&w=1000&q=80",
    alt: "Illustrative preventive HVAC maintenance",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Reach Out",
    description: "Call or email Rite Time Heating & Cooling.",
  },
  {
    number: "02",
    title: "Explain Your Needs",
    description: "Describe your heating or cooling issue or project.",
  },
  {
    number: "03",
    title: "Discuss Your HVAC Solution",
    description:
      "Discuss the installation, replacement, repair, or maintenance service you need.",
  },
  {
    number: "04",
    title: "Move Forward",
    description:
      "Connect with the company to discuss the next steps for your HVAC service.",
  },
];