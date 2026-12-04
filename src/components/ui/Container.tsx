import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CONTAINER_WIDTHS } from "@/styles/tokens";

type ContainerSize = keyof typeof CONTAINER_WIDTHS;

interface ContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  className?: string;
}

export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        CONTAINER_WIDTHS[size],
        className
      )}
    >
      {children}
    </div>
  );
}
