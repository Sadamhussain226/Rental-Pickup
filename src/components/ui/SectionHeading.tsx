import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  showAccentBar?: boolean;
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  showAccentBar = true,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-2xl space-y-3",
        isCentered && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider sm:text-sm",
            isDark ? "text-amber" : "text-teal"
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <h2
        id={id}
        className={cn(
          "text-2xl font-bold tracking-tight leading-tight sm:text-3xl",
          isDark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>

      {showAccentBar ? (
        <div
          aria-hidden="true"
          className={cn(
            "h-1 w-12 rounded-full",
            isDark ? "bg-amber" : "bg-amber",
            isCentered && "mx-auto"
          )}
        />
      ) : null}

      {description ? (
        <p
          className={cn(
            "text-sm leading-relaxed sm:text-base",
            isDark ? "text-white/85" : "text-slate"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
