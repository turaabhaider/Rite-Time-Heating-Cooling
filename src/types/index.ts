export type PropertyType = "Residential" | "Commercial";
export type ServiceRequired =
  | "Installation"
  | "Replacement"
  | "Repair"
  | "Maintenance";

export interface CoreServiceCard {
  id: string;
  number: string;
  title: string;
  serviceRequired: ServiceRequired;
  description: string;
  image: string;
  alt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}