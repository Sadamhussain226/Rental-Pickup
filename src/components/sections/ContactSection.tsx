import { Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import { EnquiryComposer } from "@/components/sections/EnquiryComposer";
import { CallButton } from "@/components/ui/CallButton";
import { EmailButton } from "@/components/ui/EmailButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { CONTACT_DETAILS } from "@/lib/contact-links";

/**
 * Complete frontend Contact section providing direct Call, WhatsApp, Email,
 * and a client-side enquiry message builder.
 */
export function ContactSection() {
  return (
    <SectionWrapper
      id="contact"
      ariaLabelledBy="contact-heading"
      surface="white"
      spacing="default"
    >
      <div className="space-y-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="Direct Enquiries"
          title="Let's Discuss Your Transportation Requirements"
          description="Need a pickup or transportation service? Contact our team directly and share your cargo details, pickup location, and destination."
        />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Direct Contact Details & One-Tap Actions */}
          <div className="space-y-4 lg:col-span-6">
            <div className="rounded-2xl bg-navy p-5 text-white shadow-card sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-amber">
                Direct Business Contact
              </p>
              <h3 className="mt-1 text-xl font-bold tracking-tight">
                {CONTACT_DETAILS.businessName}
              </h3>

              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <User
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-white/70">Owner</dt>
                    <dd className="font-semibold text-white">
                      {CONTACT_DETAILS.owner}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-white/70">Location</dt>
                    <dd className="font-semibold text-white">Sharjah, UAE</dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-white/70">Phone &amp; WhatsApp</dt>
                    <dd className="font-semibold text-white">
                      {CONTACT_DETAILS.phoneDisplay} (
                      {CONTACT_DETAILS.phoneInternational})
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs text-white/70">Email</dt>
                    <dd className="truncate font-semibold text-white">
                      {CONTACT_DETAILS.email}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="grid gap-3">
              {/* Call Now Option */}
              <div className="flex flex-col gap-3 rounded-2xl border border-navy/10 bg-light-bg p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-amber">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-navy">
                      Call {CONTACT_DETAILS.phoneDisplay}
                    </p>
                    <p className="text-xs text-slate">
                      Speak directly with {CONTACT_DETAILS.owner} about your
                      trip.
                    </p>
                  </div>
                </div>
                <CallButton
                  label="Call Now"
                  variant="primary"
                  size="md"
                  className="w-full shrink-0 sm:w-40"
                />
              </div>

              {/* WhatsApp Now Option */}
              <div className="flex flex-col gap-3 rounded-2xl border border-navy/10 bg-light-bg p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-navy">
                      WhatsApp {CONTACT_DETAILS.whatsappDisplay}
                    </p>
                    <p className="text-xs text-slate">
                      Send a prefilled enquiry and edit details before sending.
                    </p>
                  </div>
                </div>
                <WhatsAppButton
                  label="WhatsApp Now"
                  variant="secondary"
                  size="md"
                  className="w-full shrink-0 sm:w-40"
                />
              </div>

              {/* Send Email Option */}
              <div className="flex flex-col gap-3 rounded-2xl border border-navy/10 bg-light-bg p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber text-navy">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-navy">
                      {CONTACT_DETAILS.email}
                    </p>
                    <p className="text-xs text-slate">
                      Opens your email app with a prefilled editable enquiry.
                    </p>
                  </div>
                </div>
                <EmailButton
                  label="Send Email"
                  variant="accent"
                  size="md"
                  className="w-full shrink-0 sm:w-40"
                />
              </div>
            </div>
          </div>

          {/* Frontend Enquiry Builder */}
          <div className="lg:col-span-6">
            <EnquiryComposer />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
