import { Phone } from "lucide-react";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { CONTACT_DETAILS, getTelHref } from "@/lib/contact-links";

interface CallButtonProps {
  label?: string;
  phone?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

/**
 * Direct phone call CTA linking straight to the business phone number.
 */
export function CallButton({
  label = "Call Now",
  phone = CONTACT_DETAILS.phoneInternational,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: CallButtonProps) {
  return (
    <Button
      href={getTelHref(phone)}
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      aria-label={`Call ${CONTACT_DETAILS.businessName} at ${CONTACT_DETAILS.phoneDisplay}`}
      className={className}
    >
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </Button>
  );
}
