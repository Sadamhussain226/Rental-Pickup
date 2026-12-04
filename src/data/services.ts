import { IMAGE_PATHS } from "@/data/images";
import type { ServiceItem } from "@/types";

export function getServiceWhatsAppMessage(serviceTitle: string): string {
  return `Hello Fayaz Pickup and Delivery, I visited your website and would like to enquire about your ${serviceTitle} service. Please guide me about suitable vehicle options, availability, and pricing.`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "pickup-rental",
    title: "Pickup Rental",
    summary:
      "Flexible 1 Ton to 7 Ton pickup and truck options available for personal, shop, and commercial transport needs.",
    image: IMAGE_PATHS.services.pickupRental,
    whatsappMessage: getServiceWhatsAppMessage("Pickup Rental"),
    iconName: "Truck",
  },
  {
    id: "goods-transportation",
    title: "Goods Transportation",
    summary:
      "Point-to-point transport for general merchandise, equipment, and everyday items across our confirmed UAE areas.",
    image: IMAGE_PATHS.services.goodsTransportation,
    whatsappMessage: getServiceWhatsAppMessage("Goods Transportation"),
    iconName: "Boxes",
  },
  {
    id: "cargo-delivery",
    title: "Cargo Delivery",
    summary:
      "Dependable transportation for boxed cargo, pallets, and bulk consignments matched to the appropriate truck size.",
    image: IMAGE_PATHS.services.cargoDelivery,
    whatsappMessage: getServiceWhatsAppMessage("Cargo Delivery"),
    iconName: "Package",
  },
  {
    id: "business-deliveries",
    title: "Business Deliveries",
    summary:
      "Transport support for workshops, retailers, wholesalers, and suppliers moving stock between locations.",
    image: IMAGE_PATHS.services.businessDeliveries,
    whatsappMessage: getServiceWhatsAppMessage("Business Deliveries"),
    iconName: "Building2",
  },
  {
    id: "moving-shifting",
    title: "Moving & Shifting",
    summary:
      "Dedicated vehicle options to help transport household furniture, appliances, and office items safely from door to door.",
    image: IMAGE_PATHS.services.movingShifting,
    whatsappMessage: getServiceWhatsAppMessage("Moving & Shifting"),
    iconName: "Home",
  },
  {
    id: "local-transportation",
    title: "Local Transportation",
    summary:
      "Convenient local trips within Sharjah and neighboring emirates coordinated directly by phone or WhatsApp.",
    image: IMAGE_PATHS.services.localTransportation,
    whatsappMessage: getServiceWhatsAppMessage("Local Transportation"),
    iconName: "MapPin",
  },
];
