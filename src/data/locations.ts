import type { ServiceArea } from "@/types";

/**
 * Strictly confirmed UAE service areas for Fayaz Pickup and Delivery.
 */
export const CONFIRMED_SERVICE_AREAS: ServiceArea[] = [
  {
    id: "sharjah",
    name: "Sharjah",
    isPrimaryBase: true,
    description:
      "Primary dispatch base for local and inter-emirate pickup rental enquiries.",
  },
  {
    id: "dubai",
    name: "Dubai",
    description:
      "Pickup rental and cargo transportation between Sharjah, Dubai, and nearby routes.",
  },
  {
    id: "abu-dhabi",
    name: "Abu Dhabi",
    description:
      "Direct pickup and truck transport trips serving Abu Dhabi destinations.",
  },
  {
    id: "ajman",
    name: "Ajman",
    description:
      "Convenient pickup and goods transportation for Ajman residential and business areas.",
  },
  {
    id: "umm-al-quwain",
    name: "Umm Al Quwain",
    description:
      "Pickup and cargo transport available for Umm Al Quwain enquiries.",
  },
  {
    id: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    description:
      "Cargo and moving transportation available for Ras Al Khaimah routes.",
  },
];
