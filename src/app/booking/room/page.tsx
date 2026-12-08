import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getActiveRooms } from "@/lib/data";
import { PageBanner } from "@/components/layout/PageBanner";
import { RoomBookingFlow } from "@/components/booking/RoomBookingFlow";

export const metadata: Metadata = {
  title: "Book a Room",
  description:
    "Select your dates, room category, and guest count to send a prefilled WhatsApp room booking enquiry to VIRAAT HOTEL & RESTAURANT on GT Road, Chitaura, Fatehpur.",
  alternates: { canonical: "/booking/room" },
};

export default function RoomBookingPage() {
  const rooms = getActiveRooms();

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Direct WhatsApp Enquiries"
        title="Room Booking"
        subtitle="Select your check-in and check-out dates, guests, and preferred room category to calculate your stay estimate and open WhatsApp directly with your prefilled booking enquiry."
        imageUrl="/images/suite-deluxe.jpg"
        imageAlt="Illustrative luxury deluxe room interior"
        breadcrumbs={[
          { label: "Rooms & Suites", href: "/rooms" },
          { label: "Book a Room" },
        ]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-16 lg:px-10 lg:py-20">
        <Suspense
          fallback={
            <div className="border border-[#2A0810]/10 bg-white p-12 text-center text-sm text-[#5E5154]">
              Loading booking form...
            </div>
          }
        >
          <RoomBookingFlow initialRooms={rooms} />
        </Suspense>
      </section>
    </div>
  );
}
