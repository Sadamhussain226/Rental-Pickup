import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type DesktopColumns = 2 | 3 | 4;

const DESKTOP_GRID_CLASSES: Record<DesktopColumns, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

interface HorizontalCardRailProps {
  children: ReactNode;
  ariaLabel: string;
  desktopColumns?: DesktopColumns;
  className?: string;
}

/**
 * Mobile-first horizontal card rail:
 * - Mobile (< md): native touch scrolling with scroll-snap, showing one complete
 *   card plus a visible peek of the next card without causing page overflow.
 * - Tablet/Desktop (md+): balanced multi-column grid.
 * - Keyboard focusable region (`tabIndex={0}`) for arrow-key horizontal scrolling.
 */
export function HorizontalCardRail({
  children,
  ariaLabel,
  desktopColumns = 3,
  className,
}: HorizontalCardRailProps) {
  return (
    <div className="relative">
      <div
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        className={cn(
          "horizontal-rail -mx-4 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-4 pt-1 pb-3 touch-pan-x",
          "[&>*]:w-[82%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[62%]",
          "focus-visible:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal",
          "md:mx-0 md:grid md:gap-6 md:overflow-visible md:px-0 md:pt-0 md:pb-0 md:[&>*]:w-auto",
          DESKTOP_GRID_CLASSES[desktopColumns],
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
