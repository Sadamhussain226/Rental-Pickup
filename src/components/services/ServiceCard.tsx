import {
  Boxes,
  Building2,
  Home,
  MapPin,
  Package,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import type { ServiceItem } from "@/types";

const SERVICE_ICONS: Record<ServiceItem["iconName"], LucideIcon> = {
  Truck,
  Package,
  Home,
  Building2,
  MapPin,
  Boxes,
};

interface ServiceCardProps {
  service: ServiceItem;
}

/**
 * Reusable ServiceCard visually distinct from VehicleCard:
 * uses Light Background card surface, top Teal accent border,
 * framed 16:9 image, inline icon + title header, and Dark Navy WhatsApp CTA.
 */
export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = SERVICE_ICONS[service.iconName];

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-navy/10 border-t-4 border-t-teal bg-light-bg p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-card-hover sm:p-5">
      <ImageContainer
        src={service.image.src}
        alt={service.image.alt}
        sizes="(max-width: 639px) 82vw, (max-width: 767px) 62vw, (max-width: 1023px) 46vw, 30vw"
        aspectRatio="16/9"
        loading="eager"
        hoverZoom
        className="rounded-xl border border-navy/10 bg-white"
      />

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-amber shadow-xs">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold tracking-tight text-navy">
            {service.title}
          </h3>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate">
          {service.summary}
        </p>

        <div className="mt-auto pt-5">
          <WhatsAppButton
            label="Enquire on WhatsApp"
            message={service.whatsappMessage}
            variant="primary"
            size="md"
            fullWidth
            className="hover:bg-teal"
          />
        </div>
      </div>
    </article>
  );
}
