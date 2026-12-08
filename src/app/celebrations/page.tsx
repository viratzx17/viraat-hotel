import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock, MessageCircle, PartyPopper, Users } from "lucide-react";
import { getActiveEventPackages, getPartyFormats } from "@/lib/data";
import { formatINR } from "@/lib/utils";
import { createQuickWhatsappUrl } from "@/lib/whatsapp";
import { PageBanner } from "@/components/layout/PageBanner";
import {
  Reveal,
  SectionHeading,
  TiltCard3D,
  VisualCaptionBadge,
} from "@/components/motion/MotionPrimitives";
import { EventEnquiryForm } from "@/components/booking/EventEnquiryForm";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata: Metadata = {
  title: "Parties & Weekend Celebrations",
  description:
    "Plan weekend parties, birthday parties, private parties, family gatherings, and group celebrations at VIRAAT HOTEL & RESTAURANT in Fatehpur, Uttar Pradesh.",
  alternates: { canonical: "/celebrations" },
};

export default function CelebrationsPage() {
  const packages = getActiveEventPackages();
  const partyFormats = getPartyFormats();

  const partyPackages = packages.filter((p) =>
    ["weekend_party", "birthday", "private_party", "family_function"].includes(
      p.category
    )
  );

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Evenings & Socials"
        title="Parties & Weekend Celebrations"
        subtitle="Dedicated hosting for weekend parties, birthday parties, private parties, family gatherings, and group celebrations at VIRAAT HOTEL & RESTAURANT, Fatehpur."
        imageUrl="/images/celebration-party.jpg"
        imageAlt="Illustrative twilight weekend party celebration lounge"
        breadcrumbs={[{ label: "Celebrations" }]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#party-form"
            className="btn-royal inline-flex items-center gap-2 bg-[#C8A96A] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409]"
          >
            <PartyPopper className="h-4 w-4" />
            <span>Request Party Enquiry</span>
          </a>
          <a
            href={createQuickWhatsappUrl({
              category: "weekend_party",
              label: "Birthday / Weekend Party Enquiry",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#FAF6F0]/35 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F0] hover:border-[#C8A96A]"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            <span>WhatsApp Party Desk</span>
          </a>
        </div>
      </PageBanner>

      {/* Quick Anchor Strip for all 5 dedicated party formats */}
      <div className="sticky top-[72px] lg:top-[78px] z-30 border-b border-[#2A0810]/12 bg-[#F2EBE0]/95 backdrop-blur-md">
        <div className="no-scrollbar mx-auto flex max-w-[1380px] gap-2 overflow-x-auto px-5 sm:px-6 py-3 lg:px-10">
          {partyFormats.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 border border-[#2A0810]/15 bg-white px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2A0810] transition-colors hover:border-[#C8A96A] hover:bg-[#2A0810] hover:text-[#DFC896]"
            >
              {item.title}
            </a>
          ))}
        </div>
      </div>

      {/* Dedicated Premium Sections for All 5 Party Types */}
      <section className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10">
        <SectionHeading
          eyebrow="Celebration Formats"
          title="Every Gathering, Thoughtfully Hosted"
          description="Explore our five dedicated celebration styles with capacities, timings, and verified hospitality facilities. All enquiries open WhatsApp directly."
        />

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {partyFormats.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <div id={item.id} className="scroll-mt-36 h-full">
                <TiltCard3D className="group flex flex-col border border-[#2A0810]/12 bg-white">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#120407]">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      fallbackSrc="/images/celebration-party.jpg"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {item.isPlaceholderVisual && (
                      <div className="absolute bottom-2.5 left-2.5">
                        <VisualCaptionBadge show />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7A5E2A]">
                        0{idx + 1} · Celebration
                      </span>
                      <h3 className="mt-1.5 font-serif text-2xl text-[#2A0810]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5E5154]">
                        {item.description}
                      </p>

                      <div className="mt-4 space-y-1.5 border-y border-[#2A0810]/10 py-3 text-xs text-[#2A0810]">
                        <div className="flex items-center gap-2">
                          <Users className="h-3.5 w-3.5 text-[#9C7E42] shrink-0" />
                          <span>Capacity: {item.capacity}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 text-[#9C7E42] shrink-0" />
                          <span>Timings: {item.timings}</span>
                        </div>
                      </div>

                      <ul className="mt-3.5 space-y-1.5 text-xs text-[#5E5154]">
                        {item.facilities.map((fac) => (
                          <li key={fac} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C7E42]" />
                            <span>{fac}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center gap-2.5 pt-2">
                      <Link
                        href={`/event-enquiry?category=${item.bookingCategory}`}
                        className="btn-royal flex-1 inline-flex items-center justify-center bg-[#2A0810] px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
                      >
                        Enquiry Form
                      </Link>
                      <a
                        href={createQuickWhatsappUrl({
                          category: item.bookingCategory,
                          label: item.title,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 border border-[#2A0810]/20 px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2A0810] hover:border-[#C8A96A]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#1B8A4B]" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </TiltCard3D>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Editable Party Packages */}
        <div className="mt-20">
          <SectionHeading
            eyebrow="Tailored Options"
            title="Party Packages"
            description="Official package pricing, timings, and guest capacities are confirmed directly via WhatsApp based on your preferred date and group size."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {partyPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col justify-between border border-[#2A0810]/14 bg-[#F2EBE0]/75 p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl text-[#2A0810]">
                      {pkg.name}
                    </h3>
                    <span className="border border-[#C8A96A]/50 bg-white px-3 py-1 text-xs font-medium text-[#2A0810]">
                      {formatINR(pkg.price, "Rate on Request")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#5E5154]">
                    {pkg.description}
                  </p>
                  <p className="mt-3 text-xs text-[#7A5E2A]">
                    Capacity: {pkg.capacityLabel || "Confirmed on enquiry"} ·{" "}
                    Timings: {pkg.timingLabel || "By arrangement"}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#5E5154]">
                    {(pkg.highlights || []).map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C7E42]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Party Reservation Enquiry Form */}
      <section
        id="party-form"
        className="scroll-mt-32 border-t border-[#2A0810]/12 bg-[#1C050B] py-20"
      >
        <div className="mx-auto max-w-[960px] px-6 lg:px-10">
          <SectionHeading
            theme="dark"
            eyebrow="Plan Your Evening"
            title="Party Reservation Enquiry"
            description="Submit your preferred date, party type, and expected guest count to generate a temporary enquiry reference and open WhatsApp directly."
            className="mb-10"
          />
          <Suspense
            fallback={
              <div className="p-8 text-center text-white">Loading form...</div>
            }
          >
            <EventEnquiryForm
              packages={partyPackages}
              defaultCategory="weekend_party"
              heading="Party & Celebration Enquiry Form"
              subheading="All party requests are treated as enquiries until manually confirmed with official availability and package pricing by our desk via WhatsApp."
            />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
