import { NAVIGATION_ITEMS } from "@/data/navigation";

export function DesktopNavigation() {
  return (
    <nav
      aria-label="Primary navigation"
      className="hidden lg:flex lg:items-center lg:gap-4 xl:gap-7"
    >
      {NAVIGATION_ITEMS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="relative whitespace-nowrap py-2 text-sm font-semibold text-navy transition-colors duration-200 hover:text-teal focus-visible:rounded-md focus-visible:text-teal after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-teal after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
