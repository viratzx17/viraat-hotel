import React from "react";
import type { Metadata } from "next";
import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT_CONFIG } from "@/config/contact";
import { getSiteSettings } from "@/lib/data";
import { createQuickWhatsappUrl } from "@/lib/whatsapp";
import { PageBanner } from "@/components/layout/PageBanner";
import { ContactForm } from "@/components/contact/ContactForm";
import { LocationDirectionsCard } from "@/components/layout/LocationDirectionsCard";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact VIRAAT HOTEL & RESTAURANT at GT Road, Chitaura, Near Medical College, Fatehpur, Uttar Pradesh. Call or WhatsApp +91 9935209000, +91 9140737517, or +91 7652056454.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const settings = getSiteSettings();

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Direct Concierge"
        title="Contact Us"
        subtitle="Located at GT Road, Chitaura, near Medical College, Fatehpur, Uttar Pradesh. Reach our hospitality desks directly by phone, WhatsApp Click-to-Chat, or enquiry form."
        imageUrl="/images/dining-ambiance.jpg"
        imageAlt="Illustrative reception atrium"
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#C8A96A]/40 bg-[#1C050B] p-8 text-[#FAF6F0] space-y-6">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#C8A96A]">
                  Property Address
                </p>
                <h2 className="mt-1 font-serif text-3xl">
                  {settings.brandName}
                </h2>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#FAF6F0]/85">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C8A96A]" />
                <address className="not-italic leading-relaxed">
                  {settings.address}
                  <br />
                  <span className="text-[#DFC896]">{settings.landmark}</span>
                </address>
              </div>

              <div className="border-t border-[#C8A96A]/20 pt-5 space-y-3">
                <p className="text-[10.5px] uppercase tracking-[0.24em] text-[#C8A96A]">
                  Dedicated Desks — Call or WhatsApp
                </p>
                {CONTACT_CONFIG.phones.map((line) => (
                  <div
                    key={line.whatsapp}
                    className="border border-[#C8A96A]/25 bg-[#2A0810]/70 p-3.5 space-y-2.5"
                  >
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-[#DFC896]">
                        {line.label}
                      </div>
                      <div className="mt-0.5 text-base font-medium tracking-wide text-[#FAF6F0]">
                        {line.display}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={line.telHref}
                        className="inline-flex items-center justify-center gap-1.5 border border-[#C8A96A]/40 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] transition-colors hover:border-[#C8A96A] hover:text-[#DFC896]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#C8A96A]" />
                        <span>Call</span>
                      </a>
                      <a
                        href={createQuickWhatsappUrl({
                          overrideNumber: line.whatsapp,
                          label: line.label,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 border border-[#25D366]/40 bg-[#25D366]/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] transition-colors hover:bg-[#25D366] hover:text-[#120407]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {settings.email && (
                <div className="border-t border-[#C8A96A]/20 pt-4 text-sm">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#FAF6F0]/55">
                    Official Email
                  </span>
                  <a
                    href={`mailto:${settings.email}`}
                    className="mt-1 inline-block text-[#DFC896] hover:underline"
                  >
                    {settings.email}
                  </a>
                </div>
              )}

              <div className="pt-1">
                <a
                  href={settings.mapsLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal flex items-center justify-center gap-2 bg-[#C8A96A] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896]"
                >
                  <span>Google Maps Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        {/* Standard External Google Maps Directions Card (NO Maps API) */}
        <div className="mt-14">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
              Location &amp; Directions
            </h3>
            <a
              href={settings.mapsLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C] hover:text-[#9C7E42]"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <LocationDirectionsCard mapsLinkUrl={settings.mapsLinkUrl} />
        </div>
      </section>
    </div>
  );
}
