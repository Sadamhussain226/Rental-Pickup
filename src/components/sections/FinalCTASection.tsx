import { MapPin, Truck } from "lucide-react";
import { CallButton } from "@/components/ui/CallButton";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { CONTACT_DETAILS } from "@/lib/contact-links";

/**
 * Final Call-to-Action section placed above the Dark Navy footer.
 */
export function FinalCTASection() {
  return (
    <SectionWrapper
      ariaLabelledBy="final-cta-heading"
      surface="light"
      spacing="default"
    >
      <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-10 text-white shadow-card-hover sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        {/* Approved-palette decorative accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-teal/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-amber/15 blur-3xl"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl space-y-3.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber">
              <Truck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>1 Ton – 7 Ton Pickup &amp; Cargo Transport</span>
            </div>

            <h2
              id="final-cta-heading"
              className="text-2xl font-extrabold tracking-tight leading-tight text-white sm:text-3xl lg:text-4xl"
            >
              Need a Reliable Transportation Solution?
            </h2>

            <p className="text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
              Contact Fayaz Pickup and Delivery to discuss your vehicle
              requirements and transportation enquiry.
            </p>

            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 sm:text-sm">
              <MapPin
                className="h-4 w-4 shrink-0 text-amber"
                aria-hidden="true"
              />
              <span>
                Sharjah, UAE · Phone &amp; WhatsApp:{" "}
                {CONTACT_DETAILS.phoneDisplay}
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-3 min-[420px]:flex-row lg:shrink-0 lg:flex-col xl:flex-row">
            <WhatsAppButton
              label="WhatsApp Now"
              variant="accent"
              size="lg"
              className="w-full min-[420px]:w-auto font-bold shadow-sm"
            />
            <CallButton
              label="Call Now"
              variant="outlineDark"
              size="lg"
              className="w-full min-[420px]:w-auto"
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
