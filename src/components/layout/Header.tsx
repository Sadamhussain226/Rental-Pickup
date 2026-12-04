import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { DesktopNavigation } from "@/components/navigation/DesktopNavigation";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import { CallButton } from "@/components/ui/CallButton";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BUSINESS_INFO } from "@/data/business";
import { IMAGE_PATHS } from "@/data/images";
import { HEADER_WHATSAPP_MESSAGE } from "@/data/navigation";
import { getMailtoHref, getTelHref } from "@/lib/contact-links";

/**
 * Sticky responsive header with Dark Navy utility strip, aspect-safe approved logo,
 * desktop section navigation, prominent WhatsApp CTA, and mobile drawer trigger.
 */
export function Header() {
  return (
    <>
      <div className="bg-navy text-white">
        <Container className="flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1.5 text-xs">
          <p className="inline-flex min-w-0 items-center gap-1.5 text-white/90">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-amber" aria-hidden="true" />
            <span className="truncate sm:hidden">Sharjah, UAE</span>
            <span className="hidden sm:inline">{BUSINESS_INFO.location}</span>
          </p>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={getTelHref()}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-amber focus-visible:rounded-sm focus-visible:text-amber"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-amber" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={getMailtoHref()}
              className="hidden items-center gap-1.5 text-white/90 transition-colors hover:text-amber focus-visible:rounded-sm focus-visible:text-amber md:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-amber" aria-hidden="true" />
              <span>{BUSINESS_INFO.email}</span>
            </a>
          </div>
        </Container>
      </div>

      <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/95 shadow-header backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-3 sm:h-[72px] lg:gap-6">
          <a
            href="#top"
            aria-label={`${BUSINESS_INFO.name} — Back to top`}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-navy/10 bg-white p-0.5 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal sm:h-14 sm:w-14"
          >
            <Image
              src={IMAGE_PATHS.logo.src}
              alt={IMAGE_PATHS.logo.alt}
              width={120}
              height={120}
              className="h-full w-full rounded-full object-contain"
              priority
            />
          </a>

          <DesktopNavigation />

          <div className="hidden lg:flex lg:shrink-0 lg:items-center lg:gap-2.5">
            <CallButton
              label={BUSINESS_INFO.phoneDisplay}
              variant="outline"
              size="sm"
              className="hidden xl:inline-flex"
            />
            <WhatsAppButton
              label="WhatsApp Us"
              message={HEADER_WHATSAPP_MESSAGE}
              variant="accent"
              size="sm"
              className="whitespace-nowrap font-bold shadow-xs"
            />
          </div>

          <MobileNavigation />
        </Container>
      </header>
    </>
  );
}
