import { CheckCircle2, MapPin, PhoneCall, Truck } from "lucide-react";
import { CallButton } from "@/components/ui/CallButton";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BUSINESS_INFO } from "@/data/business";
import { IMAGE_PATHS } from "@/data/images";
import { CONFIRMED_SERVICE_AREAS } from "@/data/locations";
import { VEHICLE_CATEGORIES } from "@/data/vehicles";

const ABOUT_HIGHLIGHTS = [
  {
    icon: MapPin,
    label: `Operating from ${BUSINESS_INFO.location}`,
  },
  {
    icon: Truck,
    label: `Multiple Categories: ${VEHICLE_CATEGORIES.map((v) => v.tonnageLabel).join(", ")}`,
  },
  {
    icon: PhoneCall,
    label: "Convenient Phone, WhatsApp & Email Enquiries",
  },
  {
    icon: CheckCircle2,
    label: `Serving ${CONFIRMED_SERVICE_AREAS.length} Confirmed Emirates Across the UAE`,
  },
] as const;

/**
 * Complete About Us section introducing Fayaz Pickup and Delivery
 * with grounded, verifiable business facts and direct enquiry CTAs.
 */
export function AboutSection() {
  return (
    <SectionWrapper
      id="about"
      ariaLabelledBy="about-heading"
      surface="light"
      spacing="default"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Representative Operations Image */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white p-2 shadow-card">
            <ImageContainer
              src={IMAGE_PATHS.about.main.src}
              alt={IMAGE_PATHS.about.main.alt}
              aspectRatio="4/3"
              sizes="(max-width: 1023px) 100vw, 42vw"
              className="rounded-xl"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 pt-3 pb-1.5 text-xs">
              <span className="font-bold text-navy">{BUSINESS_INFO.name}</span>
              <span className="font-medium text-teal">
                {BUSINESS_INFO.location}
              </span>
            </div>
          </div>
        </div>

        {/* Business Overview Content */}
        <div className="space-y-5 lg:col-span-7">
          <SectionHeading
            id="about-heading"
            eyebrow="About Us"
            title="About Fayaz Pickup and Delivery"
          />

          <div className="space-y-3 text-sm leading-relaxed text-slate sm:text-base">
            <p>
              Operating from Sharjah in the United Arab Emirates,{" "}
              <strong className="font-semibold text-navy">
                {BUSINESS_INFO.name}
              </strong>{" "}
              provides practical pickup rental and goods transportation services
              for individuals, shops, and businesses. Managed directly by{" "}
              <strong className="font-semibold text-navy">
                {BUSINESS_INFO.owner}
              </strong>
              , our focus is straightforward communication and dependable
              transport options tailored to your load.
            </p>
            <p>
              Whether you need a compact pickup for everyday items or a larger
              cargo truck from our 1 Ton to 7 Ton vehicle categories, you can
              contact us directly to discuss pickup and drop-off details across
              Sharjah, Dubai, Abu Dhabi, Ajman, Umm Al Quwain, and Ras Al
              Khaimah.
            </p>
          </div>

          <ul className="grid gap-2.5 pt-1 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-start gap-2.5 rounded-xl border border-navy/10 bg-white px-3.5 py-2.5 text-xs font-semibold text-navy shadow-card sm:text-sm"
              >
                <Icon
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 pt-2 min-[420px]:flex-row min-[420px]:flex-wrap">
            <WhatsAppButton
              label="Chat on WhatsApp"
              variant="secondary"
              size="md"
              className="w-full min-[420px]:w-auto"
            />
            <CallButton
              label={`Call ${BUSINESS_INFO.phoneDisplay}`}
              variant="outline"
              size="md"
              className="w-full min-[420px]:w-auto"
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
