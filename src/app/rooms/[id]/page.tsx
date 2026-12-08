import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Check,
  Maximize,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { getActiveRooms, getRoomByIdOrSlug, getSiteSettings } from "@/lib/data";
import { BRAND } from "@/lib/constants";
import { buildWhatsappUrl, formatINR } from "@/lib/utils";
import { RoomGalleryViewer } from "@/components/rooms/RoomGalleryViewer";
import { PageBanner } from "@/components/layout/PageBanner";
import { SafeImage } from "@/components/ui/SafeImage";

export function generateStaticParams() {
  const rooms = getActiveRooms();
  return rooms.flatMap((room) => [{ id: room.slug }, { id: String(room.id) }]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const room = getRoomByIdOrSlug(id);
  if (!room) return { title: "Room Not Found" };
  return {
    title: room.name,
    description: room.shortDescription,
    alternates: { canonical: `/rooms/${room.slug}` },
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const room = getRoomByIdOrSlug(id);
  const allRooms = getActiveRooms();
  const settings = getSiteSettings();

  if (!room || !room.isActive) {
    notFound();
  }

  const otherRooms = allRooms.filter((r) => r.id !== room.id).slice(0, 2);

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow={room.category}
        title={room.name}
        subtitle={room.shortDescription}
        imageUrl={room.images?.[0] || "/images/suite-royal.jpg"}
        imageAlt={room.name}
        isPlaceholderVisual={room.isPlaceholderVisual}
        breadcrumbs={[
          { label: "Rooms & Suites", href: "/rooms" },
          { label: room.name },
        ]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-16 lg:px-10 lg:py-24">
        <Link
          href="/rooms"
          className="mb-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E5154] hover:text-[#2A0810]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Rooms &amp; Suites</span>
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8 space-y-8">
            <RoomGalleryViewer
              images={room.images || []}
              roomName={room.name}
              isPlaceholderVisual={room.isPlaceholderVisual}
            />

            <div className="border border-[#2A0810]/12 bg-white p-7 sm:p-9 space-y-6">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#7A5E2A]">
                  Overview
                </p>
                <h2 className="mt-1 font-serif text-3xl text-[#2A0810]">
                  About {room.name}
                </h2>
                <p className="mt-3 text-sm sm:text-[15.5px] leading-relaxed text-[#5E5154]">
                  {room.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-y border-[#2A0810]/10 py-6 sm:grid-cols-3 text-sm">
                <div className="flex items-start gap-3">
                  <BedDouble className="mt-0.5 h-5 w-5 text-[#9C7E42] shrink-0" />
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#5E5154]">
                      Bedding
                    </div>
                    <div className="font-medium text-[#2A0810]">{room.bedInfo}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-5 w-5 text-[#9C7E42] shrink-0" />
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#5E5154]">
                      Occupancy
                    </div>
                    <div className="font-medium text-[#2A0810]">
                      Up to {room.maxOccupancy} ({room.maxAdults}A, {room.maxChildren}C)
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Maximize className="mt-0.5 h-5 w-5 text-[#9C7E42] shrink-0" />
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#5E5154]">
                      Room Area
                    </div>
                    <div className="font-medium text-[#2A0810]">
                      {room.roomSize || "Confirmed on Enquiry"}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl text-[#2A0810]">
                  Configured Facilities
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm text-[#5E5154]">
                  {(room.facilities || []).map((f, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 border border-[#2A0810]/10 bg-[#FAF6F0]/70 px-4 py-3"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7E42]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="border border-[#C8A96A]/45 bg-[#1C050B] p-7 text-[#FAF6F0]">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C8A96A]">
                {room.pricePerNight !== null ? "Nightly Tariff" : "Pricing"}
              </p>
              <div className="mt-1 font-serif text-3xl text-[#FAF6F0]">
                {formatINR(room.pricePerNight, "Tariff on Request")}
              </div>
              <p className="mt-2 text-xs text-[#FAF6F0]/65">
                {room.isAvailable
                  ? "Availability & final tariff confirmed directly via WhatsApp"
                  : "Currently unavailable for enquiry"}
              </p>

              <div className="mt-6 space-y-3">
                <Link
                  href={`/booking/room?roomId=${room.id}`}
                  className="btn-royal flex w-full items-center justify-center gap-2 bg-[#C8A96A] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896]"
                >
                  <span>Check Dates &amp; Book</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsappUrl({
                    phone: settings.whatsappNumber || BRAND.primaryWhatsapp,
                    category: `Room Enquiry — ${room.name}`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 border border-[#C8A96A]/45 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFC896] hover:bg-[#4A0E1C]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>

              <div className="mt-6 border-t border-[#C8A96A]/20 pt-5 space-y-2 text-xs text-[#FAF6F0]/80">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#FAF6F0]/50">
                  Direct Call
                </p>
                {BRAND.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={p.href}
                    className="flex items-center gap-2 hover:text-[#DFC896]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C8A96A]" />
                    <span>{p.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Other Categories */}
        {otherRooms.length > 0 && (
          <div className="mt-20 border-t border-[#2A0810]/12 pt-14">
            <h3 className="font-serif text-3xl text-[#2A0810]">
              Other Room Categories
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {otherRooms.map((other) => (
                <Link
                  key={other.id}
                  href={`/rooms/${other.slug}`}
                  className="group grid grid-cols-1 sm:grid-cols-12 overflow-hidden border border-[#2A0810]/12 bg-white hover:border-[#C8A96A]"
                >
                  <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[190px] sm:col-span-5 overflow-hidden bg-[#120407]">
                    <SafeImage
                      src={other.images?.[0] || "/images/suite-deluxe.jpg"}
                      alt={other.name}
                      fallbackSrc="/images/suite-deluxe.jpg"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 sm:col-span-7 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#7A5E2A]">
                        {other.category}
                      </span>
                      <h4 className="mt-1 font-serif text-2xl text-[#2A0810]">
                        {other.name}
                      </h4>
                      <p className="mt-2 text-xs text-[#5E5154] line-clamp-2">
                        {other.shortDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs font-medium text-[#4A0E1C]">
                      <span>{formatINR(other.pricePerNight, "Tariff on Request")}</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
