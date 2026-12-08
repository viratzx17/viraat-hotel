import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, MessageCircle, ShieldCheck } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { BRAND } from "@/lib/constants";
import { buildWhatsappUrl } from "@/lib/utils";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal, SectionHeading, VisualCaptionBadge } from "@/components/motion/MotionPrimitives";
import { ViraatLogo } from "@/components/brand/ViraatLogo";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover VIRAAT HOTEL & RESTAURANT located on GT Road, Chitaura, near Medical College, Fatehpur, Uttar Pradesh — dedicated to royal Indian hospitality, stays, and celebrations.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const settings = getSiteSettings();
  const phones = [
    settings.phonePrimary,
    settings.phoneSecondary,
    settings.phoneTertiary,
  ].filter(Boolean);

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Our Heritage & Identity"
        title="About VIRAAT HOTEL & RESTAURANT"
        subtitle="Royal Indian hospitality and timeless celebrations at GT Road, Chitaura, near Medical College, Fatehpur, Uttar Pradesh."
        imageUrl="/images/dining-ambiance.jpg"
        imageAlt="Illustrative grand reception lobby atrium"
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Brand Essence */}
      <section className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <SectionHeading
              align="left"
              eyebrow="Welcome to VIRAAT"
              title={settings.aboutHeadline}
            />
            <p className="text-[15.5px] leading-relaxed text-[#5E5154]">
              {settings.aboutDescription}
            </p>
            <div className="border-l-2 border-[#C8A96A] bg-[#F2EBE0]/65 p-5">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#7A5E2A]">
                Hospitality Vision
              </p>
              <p className="mt-1.5 font-serif text-xl italic text-[#2A0810]">
                &ldquo;{settings.aboutVision}&rdquo;
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/rooms"
                className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
              >
                <span>Explore Rooms &amp; Suites</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#DFC896]" />
              </Link>
              <Link
                href="/weddings-events"
                className="inline-flex items-center gap-2 border border-[#2A0810]/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2A0810] hover:border-[#2A0810]"
              >
                <span>Weddings &amp; Events</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden border border-[#C8A96A]/35">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-palace.jpg"
                alt="Illustrative royal Indian hotel architecture at twilight"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-3 left-3">
                <VisualCaptionBadge show />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Four Pillars of VIRAAT */}
      <section className="border-y border-[#2A0810]/10 bg-[#F2EBE0] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <SectionHeading
            eyebrow="Our Offerings"
            title="Pillars of the VIRAAT Experience"
            description="Every stay and celebration is coordinated with care, transparency, and personal attention. Specific capacities, schedules, and amenities can be edited directly by management."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "Rooms & Suites",
                desc: "Comfortable, thoughtfully appointed stay options with real-time online reservation request tracking.",
                href: "/rooms",
              },
              {
                num: "02",
                title: "Swimming Pool",
                desc: "Dedicated session-based swimming pool reservation experience for families, leisure guests, and private groups.",
                href: "/swimming-pool",
              },
              {
                num: "03",
                title: "Weddings & Ceremonies",
                desc: "Elevated settings and dedicated enquiries for weddings, engagements, anniversaries, and family functions.",
                href: "/weddings-events",
              },
              {
                num: "04",
                title: "Parties & Gatherings",
                desc: "Curated reservations for birthday parties, weekend celebrations, private dinners, and group events.",
                href: "/celebrations",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="flex flex-col justify-between border border-[#2A0810]/12 bg-[#FAF6F0] p-7"
              >
                <div>
                  <span className="font-serif text-3xl text-[#C8A96A]">
                    {item.num}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl text-[#2A0810]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5E5154]">
                    {item.desc}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#4A0E1C] hover:text-[#9C7E42]"
                >
                  <span>Explore</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Brand Fact Sheet */}
      <section className="mx-auto max-w-[1140px] px-6 py-20 lg:px-10">
        <div className="border border-[#C8A96A]/40 bg-[#1C050B] p-8 sm:p-12 text-[#FAF6F0]">
          <div className="flex flex-col items-center text-center">
            <ViraatLogo
              variant="light"
              size="lg"
              customLogoUrl={settings.customLogoUrl}
            />
            <p className="mt-5 inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.26em] text-[#C8A96A]">
              <ShieldCheck className="h-4 w-4" />
              <span>Verified Property Contact Details</span>
            </p>
            <p className="mt-3 flex items-center justify-center gap-2 text-sm sm:text-base text-[#FAF6F0]/85">
              <MapPin className="h-4 w-4 shrink-0 text-[#C8A96A]" />
              <span>
                {settings.address} ({settings.landmark})
              </span>
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 border border-[#C8A96A]/35 px-4 py-2.5 text-xs text-[#DFC896] hover:bg-[#4A0E1C]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{phone}</span>
                </a>
              ))}
            </div>
            <div className="mt-6">
              <a
                href={buildWhatsappUrl({
                  phone: settings.whatsappNumber || BRAND.primaryWhatsapp,
                  category: "About VIRAAT / Visit Enquiry",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal inline-flex items-center gap-2 bg-[#C8A96A] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Connect on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
