export type VehicleCategorySlug =
  | "1-ton"
  | "2-ton"
  | "3-ton"
  | "5-ton"
  | "7-ton";

export interface ImageAsset {
  src: string;
  alt: string;
  isTemporary?: boolean;
}

export interface BusinessInfo {
  name: string;
  domain: string;
  owner: string;
  location: string;
  email: string;
  phoneDisplay: string;
  whatsappDisplay: string;
  phoneInternational: string;
  whatsappInternational: string;
  whatsappDigits: string;
  developerCredit: string;
  developerWhatsapp: string;
  developerWhatsappDigits: string;
  copyright: string;
}

export interface VehicleCategory {
  id: VehicleCategorySlug;
  name: string;
  tonnageLabel: string;
  shortTitle: string;
  summary: string;
  idealFor: string[];
  capacityNote: string;
  image: ImageAsset;
  inquirySubject: string;
  whatsappMessage: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  image: ImageAsset;
  whatsappMessage: string;
  iconName:
    | "Truck"
    | "Package"
    | "Home"
    | "Building2"
    | "MapPin"
    | "Boxes";
}

export interface ServiceArea {
  id: string;
  name: string;
  isPrimaryBase?: boolean;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}
