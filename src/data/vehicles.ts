import { IMAGE_PATHS } from "@/data/images";
import type { VehicleCategory } from "@/types";

export const VEHICLE_CAPACITY_NOTE =
  "Actual load capacity depends on the selected truck and its specifications. Contact us to confirm the suitable vehicle for your cargo.";

export const VEHICLE_IMAGE_NOTE =
  "Note: Vehicle photos shown are representative temporary illustrations of each category.";

export function getVehicleWhatsAppMessage(tonnageLabel: string): string {
  return `Hello Fayaz Pickup and Delivery, I am interested in your ${tonnageLabel} vehicle option. Please share availability and pricing. My pickup location is: ___, destination is: ___, cargo details: ___, and required date: ___.`;
}

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  {
    id: "1-ton",
    name: "1 Ton Pickup",
    tonnageLabel: "1 Ton",
    shortTitle: "Compact Pickup",
    summary:
      "Practical choice for quick local trips, single-item deliveries, small shop stock, and everyday city transport.",
    idealFor: [
      "Household items & appliances",
      "Retail & small business parcels",
      "Direct point-to-point trips",
    ],
    capacityNote: VEHICLE_CAPACITY_NOTE,
    image: IMAGE_PATHS.vehicles["1-ton"],
    inquirySubject: "1 Ton Pickup Inquiry",
    whatsappMessage: getVehicleWhatsAppMessage("1 Ton"),
  },
  {
    id: "2-ton",
    name: "2 Ton Pickup",
    tonnageLabel: "2 Ton",
    shortTitle: "Medium Pickup",
    summary:
      "Well-suited for apartment moves, office equipment, commercial supplies, and medium-sized cargo deliveries.",
    idealFor: [
      "Apartment & studio shifting",
      "Office furniture & boxes",
      "Regular commercial deliveries",
    ],
    capacityNote: VEHICLE_CAPACITY_NOTE,
    image: IMAGE_PATHS.vehicles["2-ton"],
    inquirySubject: "2 Ton Pickup Inquiry",
    whatsappMessage: getVehicleWhatsAppMessage("2 Ton"),
  },
  {
    id: "3-ton",
    name: "3 Ton Pickup",
    tonnageLabel: "3 Ton",
    shortTitle: "Large Pickup",
    summary:
      "Versatile option for larger household relocations, wholesale orders, and inter-emirate cargo transport.",
    idealFor: [
      "Home & villa furniture moves",
      "Wholesale & warehouse cargo",
      "Inter-emirate transport",
    ],
    capacityNote: VEHICLE_CAPACITY_NOTE,
    image: IMAGE_PATHS.vehicles["3-ton"],
    inquirySubject: "3 Ton Pickup Inquiry",
    whatsappMessage: getVehicleWhatsAppMessage("3 Ton"),
  },
  {
    id: "5-ton",
    name: "5 Ton Truck",
    tonnageLabel: "5 Ton",
    shortTitle: "Heavy Cargo Truck",
    summary:
      "Suited for bulk business shipments, commercial stock transfers, and larger project material deliveries.",
    idealFor: [
      "Bulk warehouse & trade goods",
      "Construction & hardware supplies",
      "Commercial business moves",
    ],
    capacityNote: VEHICLE_CAPACITY_NOTE,
    image: IMAGE_PATHS.vehicles["5-ton"],
    inquirySubject: "5 Ton Truck Inquiry",
    whatsappMessage: getVehicleWhatsAppMessage("5 Ton"),
  },
  {
    id: "7-ton",
    name: "7 Ton Truck",
    tonnageLabel: "7 Ton",
    shortTitle: "Large Cargo Truck",
    summary:
      "Designed for substantial commercial freight, industrial materials, and full-load transportation across the UAE.",
    idealFor: [
      "Heavy commercial & industrial loads",
      "High-volume palletized cargo",
      "Long-distance UAE freight runs",
    ],
    capacityNote: VEHICLE_CAPACITY_NOTE,
    image: IMAGE_PATHS.vehicles["7-ton"],
    inquirySubject: "7 Ton Truck Inquiry",
    whatsappMessage: getVehicleWhatsAppMessage("7 Ton"),
  },
];
