import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  ShieldAlert,
  Users,
  Waves,
} from "lucide-react";
import { getActivePoolData, getSiteSettings } from "@/lib/data";
import { addDaysIso, formatINR, getTodayIso } from "@/lib/utils";
import { PageBanner } from "@/components/layout/PageBanner";
import {
  ParallaxFrame,
  Reveal,
  SectionHeading,
  VisualCaptionBadge,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Swimming Pool",
  description:
    "Book swimming pool sessions and private poolside packages directly via WhatsApp at VIRAAT HOTEL & RESTAURANT in Fatehpur, Uttar Pradesh.",
  alternates: { canonical: "/swimming-pool" },
};

export default function SwimmingPoolPage() {
  const settings = getSiteSettings();
  const { slots, packages } = getActivePoolData();

  const today = getTodayIso();
  const upcoming = Array.from({ length: 7 }, (_, i) => addDaysIso(today, i));

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Resort Leisure"
        title="Swimming Pool Experience"
        subtitle="Reserve refreshing individual, family, or private group swimming pool sessions at VIRAAT HOTEL & RESTAURANT, Fatehpur."
        imageUrl="/images/pool-resort.jpg"
        imageAlt="Illustrative resort swimming pool at golden hour"
        breadcrumbs={[{ label: "Swimming Pool" }]}
      >
        <Link
          href="/booking/pool"
          className="btn-royal inline-flex items-center gap-2 bg-[#C8A96A] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896]"
        >
          <Waves className="h-4 w-4" />
          <span>Book Pool Session</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </PageBanner>

      {/* Overview & Photo */}
      <section className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <SectionHeading
              align="left"
              eyebrow="Overview"
              title="Tranquil Waters & Dedicated Sessions"
              description={settings.poolOverview}
            />
            <div className="space-y-2.5 pt-2">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#7A5E2A]">
                Available Facilities
              </p>
              {(settings.poolFacilities || []).map((f, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-[#2A0810]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#9C7E42]" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <div className="pt-3">
              <Link
                href="/booking/pool"
                className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0]"
              >
                <span>Enquire Pool Slot on WhatsApp</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#DFC896]" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden border border-[#C8A96A]/35">
              <ParallaxFrame
                src="/images/pool-resort.jpg"
                alt="Illustrative swimming pool deck and water"
                className="h-full w-full"
                offset={28}
              />
              <div className="absolute bottom-3 left-3">
                <VisualCaptionBadge show />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Pool Timings & Quick Calendar */}
        <div className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 border border-[#2A0810]/12 bg-white p-7 sm:p-9">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#7A5E2A]">
              Session Schedule
            </p>
            <h2 className="mt-1 font-serif text-3xl text-[#2A0810]">
              Pool Timings &amp; Capacity
            </h2>
            <p className="mt-2 text-xs text-[#5E5154]">
              Official timings and per-slot guest caps are configured by hotel
              management to prevent overcrowding.
            </p>

            <div className="mt-6 space-y-3">
              {slots.map((slot) => (
                <div
                  key={slot.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#2A0810]/12 bg-[#FAF6F0]/70 p-4"
                >
                  <div>
                    <div className="font-serif text-xl text-[#2A0810]">
                      {slot.label}
                    </div>
                    <div className="mt-0.5 flex flex-wrap gap-4 text-xs text-[#5E5154]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#9C7E42]" />
                        {slot.isConfigured
                          ? `${slot.startTime} – ${slot.endTime}`
                          : "Official timings set by hotel"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-[#9C7E42]" />
                        {slot.maxCapacity !== null
                          ? `Max ${slot.maxCapacity} Guests`
                          : "Capacity confirmed on WhatsApp"}
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/booking/pool"
                    className="self-start sm:self-center border border-[#2A0810]/25 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2A0810] hover:bg-[#2A0810] hover:text-[#FAF6F0] transition-colors"
                  >
                    Select Slot
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Availability Calendar Launcher */}
          <div className="lg:col-span-5 border border-[#C8A96A]/40 bg-[#1C050B] p-7 sm:p-9 text-[#FAF6F0]">
            <p className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.24em] text-[#C8A96A]">
              <Calendar className="h-3.5 w-3.5" />
              <span>Availability Calendar</span>
            </p>
            <h3 className="mt-2 font-serif text-3xl">Pick an Upcoming Date</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#FAF6F0]/70">
              Select a preferred date below to prepare your swimming pool
              booking enquiry. Final slot availability is confirmed via WhatsApp.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {upcoming.slice(0, 6).map((d) => {
                const dt = new Date(`${d}T00:00:00Z`);
                return (
                  <Link
                    key={d}
                    href={`/booking/pool?date=${d}`}
                    className="border border-[#C8A96A]/30 bg-[#2A0810]/70 p-3 text-center transition-colors hover:border-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#180409]"
                  >
                    <div className="text-[10px] uppercase tracking-wider opacity-75">
                      {dt.toLocaleDateString("en-IN", {
                        weekday: "short",
                        timeZone: "UTC",
                      })}
                    </div>
                    <div className="font-serif text-2xl font-semibold">
                      {dt.getUTCDate()}
                    </div>
                    <div className="text-[10px] uppercase opacity-75">
                      {dt.toLocaleDateString("en-IN", {
                        month: "short",
                        timeZone: "UTC",
                      })}
                    </div>
                  </Link>
                );
              })}
            </div>

            <Link
              href="/booking/pool"
              className="btn-royal mt-6 flex w-full items-center justify-center gap-2 bg-[#C8A96A] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409]"
            >
              <span>Choose Any Future Date</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Packages */}
        <div className="mt-20">
          <SectionHeading
            eyebrow="Booking Packages"
            title="Pool Packages"
            description="Packages and applicable tariffs are directly managed by VIRAAT HOTEL & RESTAURANT."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col justify-between border border-[#2A0810]/14 bg-white p-7"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A5E2A]">
                    {pkg.durationLabel}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl text-[#2A0810]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E5154]">
                    {pkg.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[#2A0810]/10 pt-4 text-xs text-[#5E5154]">
                    {(pkg.inclusions || []).map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C7E42]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#2A0810]/10 pt-4">
                  <div className="font-serif text-2xl text-[#2A0810]">
                    {formatINR(pkg.price, "Rate on Request")}
                  </div>
                  <Link
                    href={`/booking/pool?packageId=${pkg.id}`}
                    className="btn-royal mt-4 flex w-full items-center justify-center gap-2 bg-[#2A0810] px-5 py-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
                  >
                    <span>Reserve Package</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#DFC896]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Policies & Safety Guidelines */}
        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border border-[#2A0810]/12 bg-[#F2EBE0] p-7 sm:p-9">
            <h3 className="font-serif text-2xl text-[#2A0810]">
              Booking Policies
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5E5154]">
              {(settings.poolPolicies || []).map((p, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#7A5E2A]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-[#2A0810]/12 bg-[#F2EBE0] p-7 sm:p-9">
            <h3 className="inline-flex items-center gap-2 font-serif text-2xl text-[#2A0810]">
              <ShieldAlert className="h-5 w-5 text-[#7A5E2A]" />
              <span>Safety Guidelines</span>
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5E5154]">
              {(settings.poolGuidelines || []).map((g, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#7A5E2A]" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
