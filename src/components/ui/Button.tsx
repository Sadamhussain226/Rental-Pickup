import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "outline"
  | "outlineDark";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-navy text-white shadow-xs hover:bg-slate active:bg-navy focus-visible:ring-navy",
  secondary:
    "bg-teal text-white shadow-xs hover:bg-navy active:bg-teal focus-visible:ring-teal",
  accent:
    "bg-amber text-navy shadow-xs hover:bg-amber/90 active:bg-amber focus-visible:ring-amber",
  outline:
    "border border-navy/25 bg-white text-navy hover:border-teal hover:bg-light-bg hover:text-teal active:bg-light-bg focus-visible:ring-teal",
  outlineDark:
    "border border-white/35 bg-white/10 text-white hover:border-amber hover:bg-white/15 active:bg-white/20 focus-visible:ring-amber",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-10 px-3.5 py-2 text-sm gap-1.5",
  md: "min-h-11 px-5 py-2.5 text-sm sm:text-base gap-2",
  lg: "min-h-[50px] px-6 py-3 text-base gap-2.5",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center rounded-xl font-semibold leading-none transition-all duration-200 select-none active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

type ButtonAsButton = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && "w-full",
    className
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...(props as ButtonAsButton)}>
      {children}
    </button>
  );
}
