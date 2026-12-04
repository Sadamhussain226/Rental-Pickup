import {
  ArrowRight,
  Compass,
  Layers,
  MapPinned,
  MessageSquare,
  PhoneCall,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { HorizontalCardRail } from "@/components/ui/HorizontalCardRail";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const WHY_CHOOSE_US_ITEMS: BenefitItem[] = [
  {
    id: "multiple-categories",
    title: "Multiple Vehicle Categories",
    description:
      "Select from compact pickup trucks to heavy cargo trucks suited to household, retail, or commercial transport.",
    icon: Layers,
  },
  {
    id: "tonnage-range",
    title: "Options from 1 Ton to 7 Ton",
    description:
      "Available categories across 1 Ton, 2 Ton, 3 Ton, 5 Ton, and 7 Ton so you can match the truck to your cargo volume.",
    icon: Truck,
  },
  {
    id: "direct-communication",
    title: "Direct Customer Communication",
    description:
      "Speak directly with our team to coordinate pickup locations, destinations, and scheduling without extra steps.",
    icon: MessageSquare,
  },
  {
    id: "easy-enquiries",
    title: "Easy Phone & WhatsApp Enquiries",
    description:
      "Reach us in one tap by phone call, prefilled WhatsApp message, or email to check availability and rates.",
    icon: PhoneCall,
  },
  {
    id: "confirmed-coverage",
    title: "Confirmed UAE Service Areas",
    description:
      "Transportation covering Sharjah, Dubai, Abu Dhabi, Ajman, Umm Al Quwain, and Ras Al Khaimah.",
    icon: MapPinned,
  },
  {
    id: "vehicle-guidance",
    title: "Vehicle Selection Assistance",
    description:
      "Share your cargo details and route with us to get practical guidance on choosing the right vehicle category.",
    icon: Compass,
  },
];

/**
 * Why Choose Us section displaying genuine service benefits
 * in a horizontal mobile swipe rail and balanced 3-column desktop grid.
 */
export function WhyChooseUsSection() {
  return (
    <SectionWrapper
      id="why-choose-us"
      ariaLabelledBy="why-choose-us-heading"
      surface="white"
      spacing="default"
    >
      <div className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="why-choose-us-heading"
            eyebrow="Why Choose Us"
            title="Why Choose Fayaz Pickup and Delivery?"
            description="Practical vehicle choices, direct communication, and clear enquiry channels built around your transportation needs."
          />

          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal md:hidden">
            <span>Swipe to view all benefits</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </p>
        </div>

        <HorizontalCardRail
          ariaLabel="Reasons to choose Fayaz Pickup and Delivery"
          desktopColumns={3}
        >
          {WHY_CHOOSE_US_ITEMS.map(({ id, title, description, icon: Icon }) => (
            <article
              key={id}
              className="flex h-full flex-col rounded-2xl border border-navy/10 bg-light-bg p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-card-hover"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-amber shadow-xs">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold tracking-tight text-navy sm:text-lg">
                  {title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate">
                {description}
              </p>
            </article>
          ))}
        </HorizontalCardRail>
      </div>
    </SectionWrapper>
  );
}
