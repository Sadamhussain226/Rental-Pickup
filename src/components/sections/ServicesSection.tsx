import { ArrowRight } from "lucide-react";
import { ServiceCard } from "@/components/services/ServiceCard";
import { HorizontalCardRail } from "@/components/ui/HorizontalCardRail";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SERVICES } from "@/data/services";

/**
 * Complete Services section presenting all 6 core service categories
 * in a horizontal mobile swipe rail and balanced 3-column desktop grid.
 */
export function ServicesSection() {
  return (
    <SectionWrapper
      id="services"
      ariaLabelledBy="services-heading"
      surface="white"
      spacing="default"
    >
      <div className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="services-heading"
            eyebrow="Our Services"
            title="Transportation Solutions for Your Needs"
            description="Explore our pickup rental and transportation options. Contact our team to discuss your cargo, pickup location, destination, and vehicle requirements."
          />

          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal md:hidden">
            <span>Swipe to explore all {SERVICES.length} services</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </p>
        </div>

        <HorizontalCardRail
          ariaLabel="Pickup rental and transportation services"
          desktopColumns={3}
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </HorizontalCardRail>
      </div>
    </SectionWrapper>
  );
}
