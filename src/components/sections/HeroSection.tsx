import { MapPin, ShieldCheck, Truck } from "lucide-react";
import { CallButton } from "@/components/ui/CallButton";
import { Container } from "@/components/ui/Container";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BUSINESS_INFO } from "@/data/business";
import { IMAGE_PATHS } from "@/data/images";
import { CONFIRMED_SERVICE_AREAS } from "@/data/locations";
import { VEHICLE_CATEGORIES } from "@/data/vehicles";
import { DEFAULT_WHATSAPP_ENQUIRY_MESSAGE } from "@/lib/contact-links";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

export interface HeroSectionProps {
  heading?: string;
  supportingText?: string;
  whatsappLabel?: string;
  whatsappMessage?: string;
  callLabel?: string;
  image?: ImageAsset;
  className?: string;
}

const DEFAULT_HEADING =
  "Reliable Pickup Rental & Transportation Across the UAE";

const DEFAULT_SUPPORTING_TEXT =
  "From everyday goods delivery to larger cargo transportation, explore our vehicle options and contact our team to discuss your transportation requirements.";

const DEFAULT_WHATSAPP_MESSAGE = DEFAULT_WHATSAPP_ENQUIRY_MESSAGE;

/**
 * Reusable homepage HeroSection featuring a balanced desktop two-column layout,
 * compact mobile-first stacking, brand-compliant accents, and direct CTAs.
 */
export function HeroSection({
  heading = DEFAULT_HEADING,
  supportingText = DEFAULT_SUPPORTING_TEXT,
  whatsappLabel = "WhatsApp Now",
  whatsappMessage = DEFAULT_WHATSAPP_MESSAGE,
  callLabel = "Call Now",
  image = IMAGE_PATHS.hero.main,
  className,
}: HeroSectionProps) {
  const fleetRange = `${VEHICLE_CATEGORIES[0].tonnageLabel} – ${VEHICLE_CATEGORIES[VEHICLE_CATEGORIES.length - 1].tonnageLabel}`;

  return (
    <section
      aria-labelledby="hero-heading"
      className={cn(
        "relative overflow-hidden bg-navy text-white",
        className
      )}
    >
      {/* Subtle approved-palette background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-teal/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-amber/10 blur-3xl"
      />

      <Container className="relative py-10 sm:py-14 lg:py-18 xl:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Content Column */}
          <div className="space-y-5 lg:col-span-6 lg:space-y-6">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/95 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-amber" aria-hidden="true" />
              <span className="truncate">{BUSINESS_INFO.location}</span>
            </div>

            <div className="space-y-3.5">
              <h1
                id="hero-heading"
                className="text-[1.75rem] font-extrabold tracking-tight leading-[1.16] text-white sm:text-4xl lg:text-[2.625rem] xl:text-5xl"
              >
                {heading}
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
                {supportingText}
              </p>
            </div>

            {/* Direct Primary & Secondary CTAs */}
            <div className="flex flex-col gap-3 pt-1 min-[420px]:flex-row min-[420px]:flex-wrap sm:items-center">
              <WhatsAppButton
                label={whatsappLabel}
                message={whatsappMessage}
                variant="accent"
                size="lg"
                className="w-full min-[420px]:w-auto font-bold shadow-sm"
              />
              <CallButton
                label={callLabel}
                variant="outlineDark"
                size="lg"
                className="w-full min-[420px]:w-auto"
              />
            </div>

            {/* Factual Fleet & Coverage Summary */}
            <div className="grid grid-cols-1 gap-3 border-t border-white/15 pt-5 min-[420px]:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal/25 text-amber">
                  <Truck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber">
                    Fleet Options
                  </p>
                  <p className="text-sm font-medium text-white/90">
                    {fleetRange} Pickups &amp; Trucks
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal/25 text-amber">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber">
                    Direct Service
                  </p>
                  <p className="text-sm font-medium text-white/90">
                    {CONFIRMED_SERVICE_AREAS.length} UAE Emirates Covered
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Media Column */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate/40 p-1.5 shadow-card-hover sm:p-2">
              <ImageContainer
                src={image.src}
                alt={image.alt}
                aspectRatio="16/10"
                sizes="(max-width: 1023px) 100vw, 50vw"
                priority
                className="rounded-xl"
                imageClassName="object-center"
              />

              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-2.5 pt-2.5 pb-1 text-xs text-white/85">
                <span className="font-semibold text-white">
                  {BUSINESS_INFO.name}
                </span>
                <span className="text-amber font-medium">
                  Call / WhatsApp: {BUSINESS_INFO.phoneDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
