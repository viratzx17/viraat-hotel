import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getActivePoolData } from "@/lib/data";
import { PageBanner } from "@/components/layout/PageBanner";
import { PoolBookingFlow } from "@/components/booking/PoolBookingFlow";

export const metadata: Metadata = {
  title: "Book Swimming Pool",
  description:
    "Choose your preferred swimming pool session and package to send a prefilled WhatsApp enquiry to VIRAAT HOTEL & RESTAURANT in Fatehpur, Uttar Pradesh.",
  alternates: { canonical: "/booking/pool" },
};

export default function PoolBookingPage() {
  const { slots, packages } = getActivePoolData();

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Pool Enquiries"
        title="Swimming Pool Booking"
        subtitle="Select your preferred date, time slot, guest count, and package to prepare your temporary reference and open WhatsApp directly for hotel confirmation."
        imageUrl="/images/pool-resort.jpg"
        imageAlt="Illustrative resort swimming pool reservation"
        breadcrumbs={[
          { label: "Swimming Pool", href: "/swimming-pool" },
          { label: "Book Slot" },
        ]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-16 lg:px-10 lg:py-20">
        <Suspense
          fallback={
            <div className="border border-[#2A0810]/10 bg-white p-12 text-center text-sm text-[#5E5154]">
              Loading swimming pool enquiry form...
            </div>
          }
        >
          <PoolBookingFlow slots={slots} packages={packages} />
        </Suspense>
      </section>
    </div>
  );
}
