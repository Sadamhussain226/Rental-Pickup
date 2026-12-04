import { MapPin, Navigation, Route } from "lucide-react";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { IMAGE_PATHS } from "@/data/images";
import { CONFIRMED_SERVICE_AREAS } from "@/data/locations";
import { cn } from "@/lib/utils";

/**
 * Service Areas section strictly displaying the 6 confirmed UAE emirates
 * alongside a route-oriented visual card and direct route enquiry CTA.
 */
export function ServiceAreasSection() {
  return (
    <SectionWrapper
      id="service-areas"
      ariaLabelledBy="service-areas-heading"
      surface="light"
      spacing="default"
    >
      <div className="space-y-8">
        <SectionHeading
          id="service-areas-heading"
          eyebrow="Service Coverage"
          title="Serving Customers Across the UAE"
          description="Operating from Sharjah, we provide pickup rental and cargo transportation across the six confirmed emirates listed below. Contact us to confirm route availability for your pickup and drop-off points."
        />

        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Route Visual Card */}
          <div className="overflow-hidden rounded-2xl border border-navy/10 bg-navy text-white shadow-card lg:col-span-5">
            <ImageContainer
              src={IMAGE_PATHS.locations.uaeCoverage.src}
              alt={IMAGE_PATHS.locations.uaeCoverage.alt}
              aspectRatio="16/10"
              sizes="(max-width: 1023px) 100vw, 42vw"
            />
            <div className="space-y-4 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber">
                <Route className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Sharjah Dispatch Base · {CONFIRMED_SERVICE_AREAS.length} Emirates</span>
              </div>
              <p className="text-sm leading-relaxed text-white/85">
                Need pickup or cargo transportation between any of our confirmed
                service areas? Share your pickup point, destination, and load
                details on WhatsApp.
              </p>
              <WhatsAppButton
                label="Check Route Availability"
                message="Hello Fayaz Pickup and Delivery, I would like to check pickup availability for my route. Pickup area: ___, Drop-off area: ___."
                variant="accent"
                size="md"
                fullWidth
              />
            </div>
          </div>

          {/* Compact 6-Location Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:col-span-7 lg:grid-cols-2">
            {CONFIRMED_SERVICE_AREAS.map((area) => (
              <article
                key={area.id}
                className={cn(
                  "flex flex-col rounded-2xl border bg-white p-3.5 shadow-card transition-all duration-200 hover:border-teal/40 hover:shadow-card-hover sm:p-5",
                  area.isPrimaryBase
                    ? "border-teal/40 ring-1 ring-teal/15"
                    : "border-navy/10"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                      area.isPrimaryBase
                        ? "bg-navy text-amber"
                        : "bg-light-bg text-teal"
                    )}
                  >
                    {area.isPrimaryBase ? (
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>

                  {area.isPrimaryBase ? (
                    <span className="rounded-full bg-amber/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy sm:text-xs">
                      Primary Base
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 text-sm font-bold tracking-tight text-navy sm:text-lg">
                  {area.name}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-slate sm:text-sm">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
