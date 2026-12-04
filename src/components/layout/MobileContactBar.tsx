import { CallButton } from "@/components/ui/CallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

/**
 * Fixed bottom quick-contact bar for mobile viewports (`< md`).
 * Positioned below the mobile navigation drawer (`z-50`) and sticky header (`z-40`).
 */
export function MobileContactBar() {
  return (
    <div
      role="region"
      aria-label="Mobile quick contact bar"
      className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-amber bg-white/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-floating backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <CallButton
          label="CALL NOW"
          variant="primary"
          size="md"
          fullWidth
          className="min-h-12 text-xs font-bold tracking-wide sm:text-sm"
        />
        <WhatsAppButton
          label="WHATSAPP"
          variant="secondary"
          size="md"
          fullWidth
          className="min-h-12 text-xs font-bold tracking-wide sm:text-sm"
        />
      </div>
    </div>
  );
}
