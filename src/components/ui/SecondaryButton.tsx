import { Button, type ButtonProps } from "@/components/ui/Button";

type SecondaryTone = "teal" | "outline" | "outlineDark";

type SecondaryButtonProps = Omit<ButtonProps, "variant"> & {
  tone?: SecondaryTone;
};

/**
 * Secondary action button using Teal brand color (default) or accessible outline variants.
 */
export function SecondaryButton({
  tone = "teal",
  ...props
}: SecondaryButtonProps) {
  const variant = tone === "teal" ? "secondary" : tone;
  return <Button variant={variant} {...(props as ButtonProps)} />;
}
