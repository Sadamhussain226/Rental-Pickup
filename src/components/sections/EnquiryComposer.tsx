"use client";

import { Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { VEHICLE_CATEGORIES } from "@/data/vehicles";
import {
  buildCustomEmailEnquiryBody,
  buildCustomWhatsAppEnquiryMessage,
  DEFAULT_EMAIL_SUBJECT,
  getMailtoHref,
  getWhatsAppHref,
} from "@/lib/contact-links";

/**
 * Client-side enquiry helper that formats the visitor's route & cargo notes
 * directly into a WhatsApp link or editable mailto draft (no backend submission).
 */
export function EnquiryComposer() {
  const [pickupLocation, setPickupLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [vehicleRequired, setVehicleRequired] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [cargoDetails, setCargoDetails] = useState("");

  const draft = {
    pickupLocation,
    destination,
    vehicleRequired,
    preferredDate,
    cargoDetails,
  };

  const whatsappHref = getWhatsAppHref(buildCustomWhatsAppEnquiryMessage(draft));
  const mailtoHref = getMailtoHref(
    DEFAULT_EMAIL_SUBJECT,
    buildCustomEmailEnquiryBody(draft)
  );

  const inputClassName =
    "w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate/55 transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20";

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      aria-labelledby="enquiry-builder-heading"
      className="rounded-2xl border border-navy/10 bg-light-bg p-5 shadow-card sm:p-6"
    >
      <div className="space-y-1">
        <h3
          id="enquiry-builder-heading"
          className="text-lg font-bold tracking-tight text-navy sm:text-xl"
        >
          Prepare Your Enquiry Message
        </h3>
        <p className="text-xs leading-relaxed text-slate sm:text-sm">
          Fill in any details you have, then open WhatsApp or your email app to
          review and send directly.
        </p>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-pickup"
            className="block text-xs font-semibold text-navy sm:text-sm"
          >
            Pickup Location
          </label>
          <input
            id="enquiry-pickup"
            type="text"
            value={pickupLocation}
            onChange={(event) => setPickupLocation(event.target.value)}
            placeholder="e.g. Sharjah Industrial Area"
            className={inputClassName}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-destination"
            className="block text-xs font-semibold text-navy sm:text-sm"
          >
            Destination
          </label>
          <input
            id="enquiry-destination"
            type="text"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            placeholder="e.g. Dubai / Abu Dhabi"
            className={inputClassName}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-vehicle"
            className="block text-xs font-semibold text-navy sm:text-sm"
          >
            Vehicle Required
          </label>
          <select
            id="enquiry-vehicle"
            value={vehicleRequired}
            onChange={(event) => setVehicleRequired(event.target.value)}
            className={inputClassName}
          >
            <option value="">Need guidance on vehicle size</option>
            {VEHICLE_CATEGORIES.map((vehicle) => (
              <option key={vehicle.id} value={vehicle.name}>
                {vehicle.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-date"
            className="block text-xs font-semibold text-navy sm:text-sm"
          >
            Preferred Date
          </label>
          <input
            id="enquiry-date"
            type="text"
            value={preferredDate}
            onChange={(event) => setPreferredDate(event.target.value)}
            placeholder="e.g. Tomorrow / Flexible"
            className={inputClassName}
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <label
            htmlFor="enquiry-cargo"
            className="block text-xs font-semibold text-navy sm:text-sm"
          >
            Cargo Details
          </label>
          <textarea
            id="enquiry-cargo"
            rows={3}
            value={cargoDetails}
            onChange={(event) => setCargoDetails(event.target.value)}
            placeholder="Briefly describe your furniture, boxes, goods, or cargo"
            className={inputClassName}
          />
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Button
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="accent"
          size="md"
          fullWidth
          className="font-bold"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp Now</span>
        </Button>

        <Button
          href={mailtoHref}
          variant="outline"
          size="md"
          fullWidth
        >
          <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Send Email</span>
        </Button>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-slate/80">
        Your details are prepared locally in your browser and are not stored on
        a server. You can review and edit the message before sending.
      </p>
    </form>
  );
}
