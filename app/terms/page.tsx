import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { PageBanner } from "@/components/layout/PageBanner";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing stays, swimming pool bookings, and event enquiries at VIRAAT HOTEL & RESTAURANT, Fatehpur.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Guest Guidelines"
        title="Terms & Conditions"
        subtitle={`General reservation and property terms for ${BRAND.name}, Fatehpur, Uttar Pradesh.`}
        imageUrl="/images/hero-palace.jpg"
        imageAlt="VIRAAT HOTEL & RESTAURANT terms banner"
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />

      <article className="mx-auto max-w-4xl px-6 py-16 lg:px-10 space-y-8 text-sm leading-relaxed text-[#5E5154]">
        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            1. Reservation &amp; Enquiry Status
          </h2>
          <p>
            Submitting a room, swimming pool, wedding, party, or event enquiry
            form on this website generates a temporary reference ID and prepares
            a prefilled WhatsApp message. No booking is reserved or confirmed
            automatically; a reservation is deemed confirmed only after manual
            verification and reply by the management of{" "}
            <strong>{BRAND.name}</strong> via WhatsApp or phone.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            2. Tariffs, Taxes &amp; Packages
          </h2>
          <p>
            Room tariffs, pool slot charges, and wedding/event package quotations
            are configured by hotel management and may be subject to applicable
            government taxes, seasonal availability, and written agreement at the
            property desk. Where pricing displays &ldquo;Tariff on Request&rdquo;,
            official rates will be communicated directly prior to confirmation.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            3. Guest Identification &amp; Conduct
          </h2>
          <p>
            Guests checking into accommodation are required to present valid
            government-issued photo identification as per local hospitality laws
            in Uttar Pradesh, India. Guests using the swimming pool or event
            premises agree to abide by posted safety guidelines and staff
            instructions.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            4. Property Visuals
          </h2>
          <p>
            Images labeled <em>&ldquo;Illustrative Visual&rdquo;</em> serve as
            temporary editorial previews until official photographs of the
            corresponding spaces are uploaded by hotel management.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            5. Contact &amp; Jurisdiction
          </h2>
          <p>
            For official clarification regarding property terms, contact{" "}
            <strong>{BRAND.name}</strong> at {BRAND.fullAddress} or call{" "}
            {BRAND.phones.map((p) => p.display).join(" / ")}.
          </p>
        </section>
      </article>
    </div>
  );
}
