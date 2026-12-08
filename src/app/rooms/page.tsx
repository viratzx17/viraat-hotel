import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BedDouble, Check, Info, Users } from "lucide-react";
import { getActiveRooms } from "@/lib/data";
import { formatINR } from "@/lib/utils";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal, TiltCard3D, VisualCaptionBadge } from "@/components/motion/MotionPrimitives";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Explore rooms and luxury suites at VIRAAT HOTEL & RESTAURANT in Fatehpur, Uttar Pradesh. Request availability and book directly via WhatsApp.",
  alternates: { canonical: "/rooms" },
};

export default function RoomsPage() {
  const rooms = getActiveRooms();
  const hasUnpriced = rooms.some((r) => r.pricePerNight === null);

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Accommodation"
        title="Rooms & Suites"
        subtitle="Sanctuaries of comfort and understated royal Indian elegance on GT Road, Chitaura, Fatehpur. Select your preferred category and send a direct WhatsApp enquiry."
        imageUrl="/images/suite-royal.jpg"
        imageAlt="Illustrative royal Indian luxury suite interior"
        breadcrumbs={[{ label: "Rooms & Suites" }]}
      >
        <Link
          href="/booking/room"
          className="btn-royal inline-flex items-center gap-2 bg-[#C8A96A] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896]"
        >
          <span>Check Dates &amp; Book Now</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </PageBanner>

      <section className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10">
        {hasUnpriced && (
          <div className="mb-10 flex items-start gap-3 border border-[#C8A96A]/45 bg-[#F2EBE0] p-4 text-xs leading-relaxed text-[#4A0E1C]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7E42]" />
            <span>
              <strong>Transparent Pricing Policy:</strong> We never display
              fabricated room rates or inventory counts. Categories displaying{" "}
              <em>&ldquo;Tariff on Request&rdquo;</em> are confirmed directly by
              our front desk via WhatsApp or phone for your chosen dates.
            </span>
          </div>
        )}

        <div className="space-y-12">
          {rooms.map((room, idx) => (
            <Reveal key={room.id} delay={idx * 0.08}>
              <TiltCard3D maxTilt={2.2}>
                <article className="grid grid-cols-1 overflow-hidden border border-[#2A0810]/14 bg-white lg:grid-cols-12">
                  <div
                    className={`relative aspect-[16/11] lg:aspect-auto lg:min-h-[380px] lg:col-span-6 overflow-hidden bg-[#120407] ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <SafeImage
                      src={room.images?.[0] || "/images/suite-deluxe.jpg"}
                      alt={room.name}
                      fallbackSrc="/images/suite-deluxe.jpg"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute left-4 top-4 bg-[#1C050B]/88 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#DFC896]">
                      {room.category}
                    </div>
                    {room.isPlaceholderVisual && (
                      <div className="absolute bottom-3 left-4">
                        <VisualCaptionBadge show />
                      </div>
                    )}
                  </div>

                  <div
                    className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 ${
                      idx % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#7A5E2A]">
                          0{idx + 1} · {room.category}
                        </span>
                        <span
                          className={`border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                            room.isAvailable
                              ? "border-emerald-700/30 bg-emerald-50 text-emerald-800"
                              : "border-rose-700/30 bg-rose-50 text-rose-800"
                          }`}
                        >
                          {room.isAvailable
                            ? room.totalUnits !== null
                              ? `${room.totalUnits} Configured`
                              : "Open for Request"
                            : "Unavailable"}
                        </span>
                      </div>

                      <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#2A0810]">
                        {room.name}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-[#5E5154]">
                        {room.description}
                      </p>

                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 border-y border-[#2A0810]/10 py-4 text-xs text-[#2A0810]">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 shrink-0 text-[#9C7E42]" />
                          <span>
                            Max {room.maxOccupancy} Guests ({room.maxAdults}A /{" "}
                            {room.maxChildren}C)
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <BedDouble className="h-4 w-4 shrink-0 text-[#9C7E42]" />
                          <span>{room.bedInfo}</span>
                        </div>
                      </div>

                      {room.facilities && room.facilities.length > 0 && (
                        <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-[#5E5154]">
                          {room.facilities.slice(0, 6).map((f, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C7E42]" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[#2A0810]/10 pt-5">
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-[#5E5154]">
                          {room.pricePerNight !== null
                            ? "Nightly Tariff"
                            : "Pricing"}
                        </span>
                        <span className="font-serif text-2xl font-medium text-[#2A0810]">
                          {formatINR(room.pricePerNight, "Tariff on Request")}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <Link
                          href={`/rooms/${room.slug}`}
                          className="inline-flex items-center justify-center border border-[#2A0810]/25 px-5 py-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#2A0810] hover:border-[#2A0810]"
                        >
                          View Details
                        </Link>
                        <Link
                          href={`/booking/room?roomId=${room.id}`}
                          className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-6 py-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
                        >
                          <span>Book Now</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#DFC896]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
