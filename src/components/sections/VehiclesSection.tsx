import { ArrowRight, Info } from "lucide-react";
import { CallButton } from "@/components/ui/CallButton";
import { HorizontalCardRail } from "@/components/ui/HorizontalCardRail";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import {
  VEHICLE_CAPACITY_NOTE,
  VEHICLE_CATEGORIES,
  VEHICLE_IMAGE_NOTE,
} from "@/data/vehicles";

/**
 * Complete Vehicle Categories section displaying all 5 tonnage options
 * in a mobile horizontal swipe rail and balanced desktop grid.
 */
export function VehiclesSection() {
  return (
    <SectionWrapper
      id="vehicles"
      ariaLabelledBy="vehicles-heading"
      surface="light"
      spacing="default"
    >
      <div className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="vehicles-heading"
            eyebrow="Our Fleet Options"
            title="Choose the Right Vehicle for Your Load"
            description="Explore our available vehicle categories and contact us to discuss the right transportation option for your requirements."
          />

          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal md:hidden">
            <span>Swipe to view all {VEHICLE_CATEGORIES.length} vehicles</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </p>
        </div>

        <HorizontalCardRail
          ariaLabel="Available vehicle categories"
          desktopColumns={3}
        >
          {VEHICLE_CATEGORIES.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </HorizontalCardRail>

        <div className="flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber/20 text-navy">
              <Info className="h-5 w-5 text-teal" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-navy">
                {VEHICLE_CAPACITY_NOTE}
              </p>
              <p className="text-xs text-slate/85">{VEHICLE_IMAGE_NOTE}</p>
            </div>
          </div>

          <CallButton
            label="Call for Advice"
            variant="outline"
            size="sm"
            className="shrink-0 self-start sm:self-center"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
