import { CheckCircle2 } from "lucide-react";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import type { VehicleCategory } from "@/types";

interface VehicleCardProps {
  vehicle: VehicleCategory;
}

/**
 * Reusable card displaying a pickup/cargo truck category and its prefilled WhatsApp inquiry CTA.
 */
export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-card-hover">
      <ImageContainer
        src={vehicle.image.src}
        alt={vehicle.image.alt}
        sizes="(max-width: 639px) 82vw, (max-width: 767px) 62vw, (max-width: 1023px) 46vw, 31vw"
        aspectRatio="16/10"
        loading="eager"
        hoverZoom
        overlay={
          <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-navy/90 px-3 py-1 text-xs font-bold tracking-wide text-white shadow-xs">
            {vehicle.tonnageLabel}
          </span>
        }
      />

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal">
          {vehicle.shortTitle}
        </p>

        <h3 className="mt-1 text-lg font-bold tracking-tight text-navy sm:text-xl">
          {vehicle.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate">
          {vehicle.summary}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-navy/10 pt-3">
          {vehicle.idealFor.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs font-medium text-slate sm:text-sm"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <WhatsAppButton
            label={`Enquire on WhatsApp`}
            message={vehicle.whatsappMessage}
            variant="secondary"
            size="md"
            fullWidth
          />
        </div>
      </div>
    </article>
  );
}
