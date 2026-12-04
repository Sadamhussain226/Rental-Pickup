import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { BUSINESS_INFO } from "@/data/business";
import { IMAGE_PATHS } from "@/data/images";
import { CONFIRMED_SERVICE_AREAS } from "@/data/locations";
import { NAVIGATION_ITEMS } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { VEHICLE_CATEGORIES } from "@/data/vehicles";
import {
  CONTACT_DETAILS,
  getDeveloperWhatsAppHref,
  getMailtoHref,
  getTelHref,
  getWhatsAppHref,
} from "@/lib/contact-links";

/**
 * Complete responsive Dark Navy footer organized cleanly for desktop and mobile,
 * with safe bottom spacing above the fixed mobile contact bar.
 */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy pt-10 pb-[calc(5.75rem+env(safe-area-inset-bottom))] text-white sm:pt-12 md:pb-10">
      <Container className="space-y-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Direct Contact */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-3">
              <a
                href="#top"
                aria-label={`${CONTACT_DETAILS.businessName} — Back to top`}
                className="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-xs"
              >
                <Image
                  src={IMAGE_PATHS.logo.src}
                  alt={IMAGE_PATHS.logo.alt}
                  width={96}
                  height={96}
                  className="h-full w-full rounded-full object-contain"
                />
              </a>
              <div className="min-w-0">
                <p className="text-base font-bold leading-snug text-white">
                  {CONTACT_DETAILS.businessName}
                </p>
                <p className="text-xs font-medium text-amber">
                  Sharjah, UAE
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-white/80 sm:text-sm">
              Pickup rental and goods transportation operating from Sharjah,
              offering 1 Ton to 7 Ton vehicle options across our confirmed UAE
              service areas.
            </p>

            <ul className="space-y-2 border-t border-white/10 pt-4 text-xs sm:text-sm">
              <li>
                <a
                  href={getTelHref()}
                  className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-amber"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span>Phone: {CONTACT_DETAILS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-amber"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span>WhatsApp: {CONTACT_DETAILS.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={getMailtoHref()}
                  className="inline-flex min-w-0 items-center gap-2 text-white/90 transition-colors hover:text-amber"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span className="truncate">{CONTACT_DETAILS.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-white/80">
                <MapPin
                  className="h-4 w-4 shrink-0 text-amber"
                  aria-hidden="true"
                />
                <span>Location: Sharjah, UAE</span>
              </li>
            </ul>
          </div>

          {/* Organized Link Groups (2-col compact on mobile, 4-col on sm/lg) */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4 lg:col-span-8 lg:gap-6">
            <nav aria-label="Footer quick links" className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber">
                Quick Links
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                {NAVIGATION_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-block py-0.5 text-white/80 transition-colors hover:text-amber"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber">
                Vehicles
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                {VEHICLE_CATEGORIES.map((vehicle) => (
                  <li key={vehicle.id}>
                    <a
                      href="#vehicles"
                      className="inline-block py-0.5 text-white/80 transition-colors hover:text-amber"
                    >
                      {vehicle.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber">
                Services
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      className="inline-block py-0.5 text-white/80 transition-colors hover:text-amber"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber">
                Service Areas
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                {CONFIRMED_SERVICE_AREAS.map((area) => (
                  <li key={area.id}>
                    <a
                      href="#service-areas"
                      className="inline-block py-0.5 text-white/80 transition-colors hover:text-amber"
                    >
                      {area.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Clickable Developer Attribution */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 border-t border-white/15 pt-5 text-center text-xs text-white/75">
          <p>{BUSINESS_INFO.copyright}</p>
          <p>
            <a
              href={getDeveloperWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact developer Sadam Hussain on WhatsApp"
              className="inline-flex items-center gap-1.5 font-semibold text-amber underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <span>{BUSINESS_INFO.developerCredit}</span>
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
