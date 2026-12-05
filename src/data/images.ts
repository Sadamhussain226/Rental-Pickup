import type { ImageAsset } from "@/types";

/**
 * Centralized image paths for Fayaz Pickup and Delivery.
 * Replace temporary local image paths here when final branded photography
 * and the approved logo file are added to `public/images/`.
 */
export const IMAGE_PATHS = {
  logo: {
    /**
     * Approved logo directory: `public/images/logo/`
     * Approved logo file containing the pickup transportation symbol and
     * "Fayaz Pickup and Delivery" underneath.
     */
    src: "/images/logo/logo.png",
    alt: "Fayaz Pickup and Delivery logo",
    isTemporary: false,
  } satisfies ImageAsset,

  hero: {
    main: {
      src: "/images/hero/hero-transport.webp",
      alt: "Commercial cage pickup truck in Dubai ready for UAE pickup rental and cargo transport",
      isTemporary: false,
    } satisfies ImageAsset,
  },

  vehicles: {
    "1-ton": {
      src: "/images/vehicles/1-ton-pickup.jpeg",
      alt: "1 Ton Pickup truck with cargo cage",
      isTemporary: false,
    } satisfies ImageAsset,
    "2-ton": {
      src: "/images/vehicles/2-ton-pickup.jpeg",
      alt: "2 Ton Pickup cargo truck with cage body",
      isTemporary: false,
    } satisfies ImageAsset,
    "3-ton": {
      src: "/images/vehicles/3-ton-pickup.jpeg",
      alt: "3 Ton Pickup commercial cargo truck with cage body",
      isTemporary: false,
    } satisfies ImageAsset,
    "5-ton": {
      src: "/images/vehicles/5-ton-truck.jpg",
      alt: "5 Ton Pickup commercial cargo truck with cage body",
      isTemporary: false,
    } satisfies ImageAsset,
    "7-ton": {
      src: "/images/vehicles/7-ton-pickup.jpeg",
      alt: "7 Ton Pickup heavy-duty cargo truck with cage body",
      isTemporary: false,
    } satisfies ImageAsset,
  },

  services: {
    pickupRental: {
      src: "/images/services/pickup-rental.jpg",
      alt: "Representative pickup truck for pickup rental service",
      isTemporary: true,
    } satisfies ImageAsset,
    goodsTransportation: {
      src: "/images/services/goods-transport.jpg",
      alt: "Representative commercial truck for goods transportation",
      isTemporary: true,
    } satisfies ImageAsset,
    cargoDelivery: {
      src: "/images/services/delivery-loading.jpg",
      alt: "Loading cargo boxes into a delivery vehicle",
      isTemporary: true,
    } satisfies ImageAsset,
    businessDeliveries: {
      src: "/images/services/business-deliveries.jpg",
      alt: "Commercial box truck for business deliveries",
      isTemporary: true,
    } satisfies ImageAsset,
    movingShifting: {
      src: "/images/services/moving-shifting.jpg",
      alt: "Packed moving boxes loaded inside a transport vehicle",
      isTemporary: true,
    } satisfies ImageAsset,
    localTransportation: {
      src: "/images/services/local-transport.jpg",
      alt: "Pickup truck for local transportation trips",
      isTemporary: true,
    } satisfies ImageAsset,
  },

  about: {
    main: {
      src: "/images/services/delivery-loading.jpg",
      alt: "Cargo boxes being loaded into a commercial delivery vehicle for UAE transport",
      isTemporary: true,
    } satisfies ImageAsset,
  },

  locations: {
    uaeCoverage: {
      src: "/images/locations/uae-transport.jpg",
      alt: "United Arab Emirates highway network serving our confirmed service emirates",
      isTemporary: true,
    } satisfies ImageAsset,
  },
} as const;
