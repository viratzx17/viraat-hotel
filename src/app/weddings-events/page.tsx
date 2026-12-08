import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { getActiveEventPackages } from "@/lib/data";
import { buildWhatsappUrl, formatINR } from "@/lib/utils";
import { PageBanner } from "@/components/layout/PageBanner";
import {
  Reveal,
  SectionHeading,
  VisualCaptionBadge,
} from "@/components/motion/MotionPrimitives";
import { EventEnquiryForm } from "@/components/booking/EventEnquiryForm";

export const metadata: Metadata = {
  title: "Weddings & Grand Events",
  description:
    "Host royal weddings, engagement ceremonies, marriage anniversaries, birthday celebrations, family functions, and special events at VIRAAT HOTEL & RESTAURANT in Fatehpur, UP.",
  alternates: { canonical: "/weddings-events" },
};

const OCCASION_ORDER = [
  "wedding",
  "engagement",
  "anniversary",
  "birthday",
  "private_party",
  "family_function",
  "special_event",
];

const ANCHOR_MAP: Record<string, string> = {
  wedding: "weddings",
  engagement: "engagements",
  anniversary: "anniversaries",
  birthday: "birthdays",
  private_party: "private",
  family_function: "family",
  special_event: "special",
};

const BOOKING_CAT_MAP: Record<string, string> = {
  wedding: "wedding",
  engagement: "engagement",
  anniversary: "anniversary",
  birthday: "birthday",
  weekend_party: "weekend_party",
  private_party: "general_event",
  family_function: "general_event",
  special_event: "general_event",
};

export default function WeddingsEventsPage() {
  const packages = getActiveEventPackages();

  const ordered = OCCASION_ORDER.map((cat) =>
    packages.find((p) => p.category === cat)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Royal Celebrations"
        title="Weddings & Grand Events"
        subtitle="From timeless Indian wedding ceremonies and ring blessings to milestone anniversaries, family functions, and bespoke private events in Fatehpur."
        imageUrl="/images/wedding-lawn.jpg"
        imageAlt="Illustrative royal Indian wedding mandap lawn at dusk"
        breadcrumbs={[{ label: "Weddings & Events" }]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#enquiry"
            className="btn-royal inline-flex items-center gap-2 bg-[#C8A96A] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896]"
          >
            <span>Submit Event Enquiry</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={buildWhatsappUrl({
              routeCategory: "wedding",
              category: "Wedding & Grand Event Enquiry",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#FAF6F0]/35 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F0] hover:border-[#C8A96A]"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            <span>WhatsApp Events Desk</span>
          </a>
        </div>
      </PageBanner>

      {/* Quick Anchor Strip */}
      <div className="sticky top-[72px] lg:top-[78px] z-30 border-b border-[#2A0810]/12 bg-[#F2EBE0]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] gap-2 overflow-x-auto px-6 py-3 lg:px-10">
          {ordered.map((pkg) => (
            <a
              key={pkg.id}
              href={`#${ANCHOR_MAP[pkg.category] || pkg.slug}`}
              className="shrink-0 border border-[#2A0810]/15 bg-white px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2A0810] transition-colors hover:border-[#C8A96A] hover:bg-[#2A0810] hover:text-[#DFC896]"
            >
              {pkg.name}
            </a>
          ))}
        </div>
      </div>

      {/* Dedicated Editorial Sections for Every Occasion */}
      <section className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 space-y-20">
        {ordered.map((pkg, idx) => {
          const reverse = idx % 2 === 1;
          const bCat = BOOKING_CAT_MAP[pkg.category] || "general_event";
          return (
            <Reveal
              key={pkg.id}
              className="scroll-mt-36"
            >
              <div
                id={ANCHOR_MAP[pkg.category] || pkg.slug}
                className="grid grid-cols-1 items-center gap-10 border border-[#2A0810]/12 bg-white lg:grid-cols-12"
              >
                <div
                  className={`relative aspect-[16/11] lg:aspect-auto lg:min-h-[420px] lg:h-full lg:col-span-6 overflow-hidden bg-[#120407] ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pkg.imageUrl}
                    alt={pkg.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  {pkg.isPlaceholderVisual && (
                    <div className="absolute bottom-3 left-3">
                      <VisualCaptionBadge show />
                    </div>
                  )}
                </div>

                <div
                  className={`p-7 sm:p-11 lg:col-span-6 ${
                    reverse ? "lg:order-1" : ""
                  }`}
                >
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-[#7A5E2A]">
                    0{idx + 1} · Celebration Category
                  </span>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#2A0810]">
                    {pkg.name}
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5E5154]">
                    {pkg.description}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#2A0810]/10 py-4 text-xs">
                    <div>
                      <span className="block text-[9.5px] uppercase tracking-[0.2em] text-[#8C7E80]">
                        Venue Space
                      </span>
                      <span className="font-medium text-[#2A0810]">
                        {pkg.venueArea || "Configurable by Hotel"}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9.5px] uppercase tracking-[0.2em] text-[#8C7E80]">
                        Guest Capacity
                      </span>
                      <span className="font-medium text-[#2A0810]">
                        {pkg.capacityLabel || "Confirmed on enquiry"}
                      </span>
                    </div>
                  </div>

                  {pkg.highlights && pkg.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2 text-xs text-[#5E5154]">
                      {pkg.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C7E42]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="block text-[9.5px] uppercase tracking-[0.2em] text-[#8C7E80]">
                        Package Pricing
                      </span>
                      <span className="font-serif text-xl text-[#2A0810]">
                        {formatINR(pkg.price, "Custom Quotation")}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <Link
                        href={`/event-enquiry?category=${bCat}&packageId=${pkg.id}`}
                        className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-6 py-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#DFC896]" />
                      </Link>
                      <a
                        href={buildWhatsappUrl({
                          routeCategory: bCat as
                            | "wedding"
                            | "engagement"
                            | "anniversary"
                            | "birthday"
                            | "weekend_party"
                            | "general_event",
                          category: pkg.name,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#2A0810]/20 px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2A0810] hover:border-[#C8A96A]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#1B8A4B]" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>

      {/* Embedded Event Enquiry Form */}
      <section
        id="enquiry"
        className="border-t border-[#2A0810]/12 bg-[#F2EBE0] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[960px] px-6 lg:px-10">
          <SectionHeading
            eyebrow="Personalised Planning"
            title="Begin Your Wedding or Event Enquiry"
            description="Complete the form below to open WhatsApp directly with your event details and enquiry reference pre-filled for VIRAAT HOTEL & RESTAURANT."
            className="mb-10"
          />
          <Suspense fallback={<div className="p-8 text-center">Loading form...</div>}>
            <EventEnquiryForm
              packages={packages}
              defaultCategory="wedding"
            />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
