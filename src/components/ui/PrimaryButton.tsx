import { Button, type ButtonProps } from "@/components/ui/Button";

type PrimaryTone = "amber" | "navy";

type PrimaryButtonProps = Omit<ButtonProps, "variant"> & {
  tone?: PrimaryTone;
};

/**
 * Primary CTA button using Warm Amber highlight (default) or Dark Navy brand surface.
 */
export function PrimaryButton({
  tone = "amber",
  ...props
}: PrimaryButtonProps) {
  return (
    <Button
      variant={tone === "amber" ? "accent" : "primary"}
      {...(props as ButtonProps)}
    />
  );
}
