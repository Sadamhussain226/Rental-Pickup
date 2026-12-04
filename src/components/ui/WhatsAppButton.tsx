import { MessageCircle } from "lucide-react";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import {
  CONTACT_DETAILS,
  DEFAULT_WHATSAPP_ENQUIRY_MESSAGE,
  getWhatsAppHref,
} from "@/lib/contact-links";

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

/**
 * Direct WhatsApp CTA opening a prefilled chat with Fayaz Pickup and Delivery.
 */
export function WhatsAppButton({
  label = "WhatsApp Now",
  message = DEFAULT_WHATSAPP_ENQUIRY_MESSAGE,
  variant = "secondary",
  size = "md",
  fullWidth = false,
  className,
}: WhatsAppButtonProps) {
  return (
    <Button
      href={getWhatsAppHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      aria-label={`Chat on WhatsApp with ${CONTACT_DETAILS.businessName} at ${CONTACT_DETAILS.whatsappDisplay}`}
      className={className}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </Button>
  );
}
