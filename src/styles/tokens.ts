/**
 * Centralized Design System Tokens for Fayaz Pickup and Delivery.
 * Mirrors CSS custom properties defined in `src/app/globals.css`.
 */

export const BRAND_COLORS = {
  navy: "#102A43",
  amber: "#F4A261",
  lightBg: "#F4F7FA",
  teal: "#087E8B",
  slate: "#243B53",
  white: "#FFFFFF",
} as const;

export const TYPOGRAPHY = {
  fontFamily: {
    sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  fontSizes: {
    xs: "0.75rem", // 12px - captions, micro labels
    sm: "0.875rem", // 14px - nav links, card metadata, buttons sm
    base: "1rem", // 16px - body text
    lg: "1.125rem", // 18px - lead text, card titles
    xl: "1.25rem", // 20px - card titles md
    "2xl": "1.5rem", // 24px - section headings mobile
    "3xl": "1.875rem", // 30px - section headings desktop
    "4xl": "2.25rem", // 36px - hero heading mobile
    "5xl": "3rem", // 48px - hero heading desktop
  },
  fontWeights: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
  },
  roles: {
    mainHeading: "text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]",
    sectionHeading: "text-2xl sm:text-3xl font-bold tracking-tight leading-[1.2]",
    cardTitle: "text-lg sm:text-xl font-bold tracking-tight leading-[1.3]",
    body: "text-base font-normal leading-relaxed text-slate",
    bodySmall: "text-sm font-normal leading-relaxed text-slate",
    navigation: "text-sm font-semibold tracking-normal",
    button: "text-sm sm:text-base font-semibold tracking-normal leading-none",
    caption: "text-xs font-medium leading-normal text-slate/80",
  },
} as const;

export const SPACING = {
  sectionY: {
    compact: "py-10 sm:py-12 lg:py-16",
    default: "py-14 sm:py-16 lg:py-20",
    spacious: "py-16 sm:py-20 lg:py-24",
  },
  containerX: "px-4 sm:px-6 lg:px-8",
  cardPadding: "p-5 sm:p-6",
  gridGap: "gap-4 sm:gap-6 lg:gap-8",
} as const;

export const RADII = {
  sm: "0.5rem", // 8px
  md: "0.75rem", // 12px - buttons, small surfaces
  lg: "1rem", // 16px - cards, media containers
  xl: "1.25rem", // 20px - featured panels
  full: "9999px", // pills & badges
} as const;

export const SHADOWS = {
  card: "0 1px 3px 0 rgba(16, 42, 67, 0.08), 0 1px 2px -1px rgba(16, 42, 67, 0.06)",
  cardHover:
    "0 10px 24px -6px rgba(16, 42, 67, 0.14), 0 4px 8px -4px rgba(16, 42, 67, 0.08)",
  header: "0 2px 12px -2px rgba(16, 42, 67, 0.08)",
  floatingBar: "0 -4px 16px -4px rgba(16, 42, 67, 0.14)",
} as const;

export const CONTAINER_WIDTHS = {
  narrow: "max-w-4xl", // 896px
  default: "max-w-7xl", // 1280px
  wide: "max-w-[1400px]", // 1400px
} as const;

export const BREAKPOINTS = {
  mobileXs: "320px",
  mobileSm: "360px",
  mobileMd: "375px",
  mobileLg: "390px",
  mobileXl: "430px",
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

export const TRANSITIONS = {
  fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
  normal: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
  slow: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

export const BUTTON_DIMENSIONS = {
  sm: {
    minHeight: "2.5rem", // 40px
    paddingX: "0.875rem", // 14px
    paddingY: "0.5rem", // 8px
  },
  md: {
    minHeight: "2.75rem", // 44px comfortable mobile touch target
    paddingX: "1.25rem", // 20px
    paddingY: "0.6875rem", // 11px
  },
  lg: {
    minHeight: "3.125rem", // 50px primary hero/CTA target
    paddingX: "1.5rem", // 24px
    paddingY: "0.8125rem", // 13px
  },
} as const;

export const DESIGN_TOKENS = {
  colors: BRAND_COLORS,
  typography: TYPOGRAPHY,
  spacing: SPACING,
  radii: RADII,
  shadows: SHADOWS,
  containers: CONTAINER_WIDTHS,
  breakpoints: BREAKPOINTS,
  transitions: TRANSITIONS,
  buttonDimensions: BUTTON_DIMENSIONS,
} as const;
