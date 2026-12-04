import { BUSINESS_INFO } from "@/data/business";

export const CONTACT_DETAILS = {
  businessName: BUSINESS_INFO.name,
  owner: BUSINESS_INFO.owner,
  location: BUSINESS_INFO.location,
  phoneDisplay: BUSINESS_INFO.phoneDisplay,
  phoneInternational: BUSINESS_INFO.phoneInternational,
  whatsappDisplay: BUSINESS_INFO.whatsappDisplay,
  whatsappInternational: BUSINESS_INFO.whatsappInternational,
  whatsappDigits: BUSINESS_INFO.whatsappDigits,
  email: BUSINESS_INFO.email,
  domain: BUSINESS_INFO.domain,
} as const;

export const DEFAULT_WHATSAPP_ENQUIRY_MESSAGE = [
  "Hello, I’m interested in your pickup rental service. Please share vehicle availability and pricing.",
  "",
  "Pickup Location:",
  "Destination:",
  "Vehicle Required:",
  "Preferred Date:",
].join("\n");

export const DEFAULT_EMAIL_SUBJECT =
  "Transportation Enquiry - Fayaz Pickup and Delivery";

export const DEFAULT_EMAIL_BODY = [
  "Hello Fayaz Pickup and Delivery Team,",
  "",
  "I visited your website, pickuprentaluae.com, and would like to enquire about your pickup rental and transportation services.",
  "",
  "Please share the suitable vehicle options, availability, and pricing according to my requirements.",
  "",
  "Pickup Location:",
  "Destination:",
  "Vehicle Required:",
  "Cargo Details:",
  "Preferred Date:",
  "Additional Information:",
  "",
  "Thank you.",
].join("\n");

export interface EnquiryDraftFields {
  pickupLocation?: string;
  destination?: string;
  vehicleRequired?: string;
  cargoDetails?: string;
  preferredDate?: string;
  additionalInfo?: string;
}

/**
 * Formats a clean WhatsApp enquiry message including any visitor-entered details.
 */
export function buildCustomWhatsAppEnquiryMessage(
  fields: EnquiryDraftFields
): string {
  const pickup = fields.pickupLocation?.trim() ?? "";
  const destination = fields.destination?.trim() ?? "";
  const vehicle = fields.vehicleRequired?.trim() ?? "";
  const cargo = fields.cargoDetails?.trim() ?? "";
  const date = fields.preferredDate?.trim() ?? "";

  const lines = [
    "Hello, I’m interested in your pickup rental service. Please share vehicle availability and pricing.",
    "",
    `Pickup Location:${pickup ? ` ${pickup}` : ""}`,
    `Destination:${destination ? ` ${destination}` : ""}`,
    `Vehicle Required:${vehicle ? ` ${vehicle}` : ""}`,
    `Preferred Date:${date ? ` ${date}` : ""}`,
  ];

  if (cargo) {
    lines.push(`Cargo Details: ${cargo}`);
  }

  return lines.join("\n");
}

/**
 * Formats an editable email enquiry body including any visitor-entered details.
 */
export function buildCustomEmailEnquiryBody(
  fields: EnquiryDraftFields
): string {
  const pickup = fields.pickupLocation?.trim() ?? "";
  const destination = fields.destination?.trim() ?? "";
  const vehicle = fields.vehicleRequired?.trim() ?? "";
  const cargo = fields.cargoDetails?.trim() ?? "";
  const date = fields.preferredDate?.trim() ?? "";
  const extra = fields.additionalInfo?.trim() ?? "";

  return [
    "Hello Fayaz Pickup and Delivery Team,",
    "",
    "I visited your website, pickuprentaluae.com, and would like to enquire about your pickup rental and transportation services.",
    "",
    "Please share the suitable vehicle options, availability, and pricing according to my requirements.",
    "",
    `Pickup Location:${pickup ? ` ${pickup}` : ""}`,
    `Destination:${destination ? ` ${destination}` : ""}`,
    `Vehicle Required:${vehicle ? ` ${vehicle}` : ""}`,
    `Cargo Details:${cargo ? ` ${cargo}` : ""}`,
    `Preferred Date:${date ? ` ${date}` : ""}`,
    `Additional Information:${extra ? ` ${extra}` : ""}`,
    "",
    "Thank you.",
  ].join("\n");
}

/**
 * Returns a direct `tel:` link for calling the business owner.
 */
export function getTelHref(
  phone: string = CONTACT_DETAILS.phoneInternational
): string {
  return `tel:${phone}`;
}

/**
 * Returns a `https://wa.me/` link for direct WhatsApp enquiries.
 */
export function getWhatsAppHref(
  message: string = DEFAULT_WHATSAPP_ENQUIRY_MESSAGE,
  digits: string = CONTACT_DETAILS.whatsappDigits
): string {
  const baseUrl = `https://wa.me/${digits}`;
  if (!message) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Returns a `mailto:` link using RFC-compliant percent encoding (`%20` instead of `+`)
 * so desktop and mobile mail clients preserve spaces and line breaks cleanly.
 */
export function getMailtoHref(
  subject: string = DEFAULT_EMAIL_SUBJECT,
  body: string = DEFAULT_EMAIL_BODY
): string {
  const queryParts: string[] = [];
  if (subject) {
    queryParts.push(`subject=${encodeURIComponent(subject)}`);
  }
  if (body) {
    queryParts.push(`body=${encodeURIComponent(body)}`);
  }
  const query = queryParts.join("&");
  return `mailto:${CONTACT_DETAILS.email}${query ? `?${query}` : ""}`;
}

export const DEVELOPER_WHATSAPP_MESSAGE =
  "Hello Sadam, I visited the Fayaz Pickup and Delivery website and would like to contact you about website development.";

/**
 * Returns the WhatsApp contact link for developer attribution.
 */
export function getDeveloperWhatsAppHref(): string {
  return getWhatsAppHref(
    DEVELOPER_WHATSAPP_MESSAGE,
    BUSINESS_INFO.developerWhatsappDigits
  );
}
