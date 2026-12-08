import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { PageBanner } from "@/components/layout/PageBanner";

export const metadata: Metadata = {
  title: "Cancellation Policy",
  description:
    "Cancellation and rescheduling guidelines for VIRAAT HOTEL & RESTAURANT, Fatehpur.",
  alternates: { canonical: "/cancellation-policy" },
};

export default function CancellationPolicyPage() {
  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Reservation Policies"
        title="Cancellation Policy"
        subtitle="Clear guidelines for modifying or cancelling room, swimming pool, and event reservations."
        imageUrl="/images/hero-palace.jpg"
        imageAlt="VIRAAT HOTEL & RESTAURANT cancellation policy banner"
        breadcrumbs={[{ label: "Cancellation Policy" }]}
      />

      <article className="mx-auto max-w-4xl px-6 py-16 lg:px-10 space-y-8 text-sm leading-relaxed text-[#5E5154]">
        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            1. Pending Online Requests
          </h2>
          <p>
            Requests initiated through WhatsApp Click-to-Chat carry no online
            payment or automated charge. You may request cancellation or date
            modification at any time by messaging us on WhatsApp or calling our
            desk with your booking reference ID.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            2. Confirmed Room Reservations
          </h2>
          <p>
            Specific cancellation notice windows, advance deposit refund rules,
            and rescheduling terms for confirmed room stays are communicated by
            the front desk at the time of booking confirmation.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            3. Swimming Pool Reservations
          </h2>
          <p>
            In the event of adverse weather, safety alerts, or scheduled pool
            maintenance, hotel management may reschedule confirmed swimming pool
            sessions to an alternate slot in coordination with the guest.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            4. Weddings, Banquets &amp; Private Events
          </h2>
          <p>
            Confirmed weddings, engagements, birthday parties, and large events
            are governed by the written event booking contract issued by{" "}
            <strong>{BRAND.name}</strong> management.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-3xl text-[#2A0810]">
            5. How to Request a Cancellation
          </h2>
          <p>
            Please call our booking desk directly with your unique reference ID at{" "}
            {BRAND.phones.map((p) => p.display).join(" / ")}. Management will
            update your reservation status accordingly.
          </p>
        </section>
      </article>
    </div>
  );
}
