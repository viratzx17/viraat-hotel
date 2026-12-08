import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Info, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { createQuickWhatsappUrl } from "@/lib/whatsapp";
import { PageBanner } from "@/components/layout/PageBanner";
import {
  ParallaxFrame,
  Reveal,
  SectionHeading,
  VisualCaptionBadge,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Resort Experience",
  description:
    "Explore the architecture, resort environment, relaxation areas, outdoor spaces, and swimming pool leisure at VIRAAT HOTEL & RESTAURANT in Fatehpur, UP.",
  alternates: { canonical: "/resort" },
};

const RESORT_SPACES = [
  {
    eyebrow: "Hotel Architecture",
    title: "Royal Facade & Arrival",
    image: "/images/hero-palace.jpg",
    alt: "Illustrative royal Indian hotel architecture at twilight",
    description:
      "A gracious arrival experience along GT Road, Chitaura near the Medical College, welcoming travellers, wedding families, and evening guests.",
  },
  {
    eyebrow: "Outdoor Spaces",
    title: "Serene Resort Grounds",
    image: "/images/resort-grounds.jpg",
    alt: "Illustrative serene resort garden walkways and lawn",
    description:
      "Calm open-air environments thoughtfully maintained for relaxed evenings, morning walks, and sunlit or twilight family gatherings.",
  },
  {
    eyebrow: "Relaxation Areas",
    title: "Tranquil Interiors & Lounges",
    image: "/images/dining-ambiance.jpg",
    alt: "Illustrative luxury reception lounge interior",
    description:
      "Uncluttered, warm hospitality lounges designed for quiet conversation, unhurried check-ins, and comfortable moments between celebrations.",
  },
  {
    eyebrow: "Recreational Facilities",
    title: "Swimming Pool Leisure",
    image: "/images/pool-resort.jpg",
    alt: "Illustrative swimming pool deck at golden hour",
    description:
      "Refresh with dedicated swimming pool sessions for individuals, families, or private groups, confirmed directly via WhatsApp.",
    link: { label: "Explore Swimming Pool", href: "/swimming-pool" },
  },
];

export default function ResortPage() {
  const settings = getSiteSettings();

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Resort & Sanctuary"
        title="Resort Experience"
        subtitle="Architecture, calm outdoor grounds, welcoming relaxation areas, and swimming pool leisure along GT Road, Chitaura, Fatehpur."
        imageUrl="/images/resort-grounds.jpg"
        imageAlt="Illustrative serene luxury resort courtyard gardens"
        breadcrumbs={[{ label: "Resort Experience" }]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Resort Environment"
            title={settings.resortHeadline}
            description={settings.resortDescription}
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {RESORT_SPACES.map((space, idx) => (
            <Reveal key={space.title} delay={(idx % 2) * 0.1}>
              <div className="group flex h-full flex-col border border-[#2A0810]/12 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#160409]">
                  <ParallaxFrame
                    src={space.image}
                    alt={space.alt}
                    className="absolute inset-0 h-full w-full"
                    offset={24}
                  />
                  <div className="absolute bottom-3 left-3">
                    <VisualCaptionBadge show />
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[#7A5E2A]">
                      {space.eyebrow}
                    </p>
                    <h3 className="mt-1.5 font-serif text-3xl text-[#2A0810]">
                      {space.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5E5154]">
                      {space.description}
                    </p>
                  </div>
                  {space.link && (
                    <Link
                      href={space.link.href}
                      className="mt-5 inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#4A0E1C] hover:text-[#9C7E42]"
                    >
                      <span>{space.link.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Confirmed Property Highlights */}
        <div className="mt-20 border border-[#2A0810]/12 bg-[#F2EBE0] p-8 sm:p-12">
          <div className="max-w-2xl">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#7A5E2A]">
              Property Highlights
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#2A0810]">
              Hospitality &amp; Guest Comfort
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(settings.resortHighlights || []).map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 border border-[#2A0810]/10 bg-[#FAF6F0] p-5"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7E42]" />
                <span className="text-sm text-[#2A0810]">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-2.5 text-xs text-[#5E5154]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7E42]" />
            <span>
              We strictly list only verified property highlights and never
              invent unconfirmed facilities. Contact our desk on WhatsApp to
              confirm specific amenities before booking.
            </span>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="mt-14 flex flex-wrap justify-center gap-4">
          <Link
            href="/booking/room"
            className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0]"
          >
            <span>Book Your Stay</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#DFC896]" />
          </Link>
          <Link
            href="/booking/pool"
            className="inline-flex items-center gap-2 border border-[#2A0810]/25 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2A0810] hover:border-[#2A0810]"
          >
            <span>Enquire Swimming Pool</span>
          </Link>
          <a
            href={createQuickWhatsappUrl({
              category: "contact",
              label: "Resort Visit & Experience Enquiry",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#2A0810]/25 bg-white px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2A0810] hover:border-[#C8A96A]"
          >
            <MessageCircle className="h-4 w-4 text-[#1B8A4B]" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </section>
    </div>
  );
}
