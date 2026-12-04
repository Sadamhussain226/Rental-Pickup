import { Mail } from "lucide-react";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import {
  CONTACT_DETAILS,
  DEFAULT_EMAIL_BODY,
  DEFAULT_EMAIL_SUBJECT,
  getMailtoHref,
} from "@/lib/contact-links";

interface EmailButtonProps {
  label?: string;
  subject?: string;
  body?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

/**
 * Direct email CTA opening the user's email client addressed to the owner.
 */
export function EmailButton({
  label = "Send Email",
  subject = DEFAULT_EMAIL_SUBJECT,
  body = DEFAULT_EMAIL_BODY,
  variant = "outline",
  size = "md",
  fullWidth = false,
  className,
}: EmailButtonProps) {
  return (
    <Button
      href={getMailtoHref(subject, body)}
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      aria-label={`Send an email to ${CONTACT_DETAILS.email}`}
      className={className}
    >
      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </Button>
  );
}
