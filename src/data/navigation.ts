import { DEFAULT_WHATSAPP_ENQUIRY_MESSAGE } from "@/lib/contact-links";
import type { NavItem } from "@/types";

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: "Home", href: "#top" },
  { label: "Vehicles", href: "#vehicles" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Service Areas", href: "#service-areas" },
  { label: "Contact", href: "#contact" },
];

export const HEADER_WHATSAPP_MESSAGE = DEFAULT_WHATSAPP_ENQUIRY_MESSAGE;
