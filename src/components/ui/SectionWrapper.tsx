import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { SPACING } from "@/styles/tokens";

type SectionSurface = "light" | "white" | "navy";
type SectionSpacing = keyof typeof SPACING.sectionY;

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  light: "bg-light-bg text-slate",
  white: "bg-white text-slate",
  navy: "bg-navy text-white",
};

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  ariaLabelledBy?: string;
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  containerSize?: "narrow" | "default" | "wide";
  withContainer?: boolean;
  className?: string;
  containerClassName?: string;
}

/**
 * Semantic section layout wrapper enforcing brand surfaces and responsive vertical rhythm.
 */
export function SectionWrapper({
  children,
  id,
  ariaLabelledBy,
  surface = "light",
  spacing = "default",
  containerSize = "default",
  withContainer = true,
  className,
  containerClassName,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        "relative w-full scroll-mt-24",
        SURFACE_CLASSES[surface],
        SPACING.sectionY[spacing],
        className
      )}
    >
      {withContainer ? (
        <Container size={containerSize} className={containerClassName}>
          {children}
        </Container>
      ) : (
        children
      )}
    </section>
  );
}
