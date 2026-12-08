"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, MapPin, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { ViraatLogo } from "@/components/brand/ViraatLogo";
import { BRAND } from "@/lib/constants";
import { buildWhatsappUrl } from "@/lib/utils";
import type { SiteSettings } from "@/lib/types";

interface SiteFooterProps {
  settings?: Partial<SiteSettings> | null;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const phones = [
    settings?.phonePrimary || BRAND.phones[0].display,
    settings?.phoneSecondary || BRAND.phones[1].display,
    settings?.phoneTertiary || BRAND.phones[2].display,
  ].filter(Boolean);

  const mapsLink = settings?.mapsLinkUrl || BRAND.mapsLinkUrl;
  const socials = [
    { label: "Instagram", href: settings?.socialInstagram },
    { label: "Facebook", href: settings?.socialFacebook },
    { label: "YouTube", href: settings?.socialYoutube },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href));

  return (
    <footer className="relative border-t border-[#C8A96A]/25 bg-[#160409] text-[#FAF6F0]">
      {/* Subtle architectural top hairline accent */}
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <ViraatLogo
                variant="light"
                size="lg"
                customLogoUrl={settings?.customLogoUrl}
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#FAF6F0]/70">
              A premier hospitality destination in Fatehpur, Uttar Pradesh, bringing
              together refined stays, resort swimming pool leisure, royal weddings,
              and memorable celebrations.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsappUrl({
                  phone: settings?.whatsappNumber || BRAND.primaryWhatsapp,
                  category: "General Hospitality Enquiry",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#C8A96A]/45 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFC896] transition-colors hover:border-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#160409]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#FAF6F0]/20 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF6F0]/80 transition-colors hover:border-[#C8A96A] hover:text-[#DFC896]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C8A96A]" />
                <span>Directions</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </div>
            {socials.length > 0 && (
              <div className="flex items-center gap-4 pt-2 text-xs uppercase tracking-[0.18em] text-[#C8A96A]">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAF6F0] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C8A96A]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6F0]/72">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Rooms & Suites", href: "/rooms" },
                { label: "Resort Experience", href: "/resort" },
                { label: "Swimming Pool", href: "/swimming-pool" },
                { label: "Gallery", href: "/gallery" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block transition-all hover:translate-x-1 hover:text-[#DFC896]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Reservations & Events */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C8A96A]">
              Reservations &amp; Events
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6F0]/72">
              {[
                { label: "Book a Room", href: "/booking/room" },
                { label: "Book Swimming Pool", href: "/booking/pool" },
                { label: "Weddings & Grand Events", href: "/weddings-events" },
                { label: "Engagement Enquiry", href: "/event-enquiry?category=engagement" },
                { label: "Anniversary Enquiry", href: "/event-enquiry?category=anniversary" },
                { label: "Parties & Celebrations", href: "/celebrations" },
                { label: "Birthday Party Enquiry", href: "/event-enquiry?category=birthday" },
                { label: "Weekend Party Enquiry", href: "/event-enquiry?category=weekend_party" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block transition-all hover:translate-x-1 hover:text-[#DFC896]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact Numbers */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C8A96A]">
              Location &amp; Enquiries
            </h3>
            <div className="flex items-start gap-3 text-sm text-[#FAF6F0]/78">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C8A96A]" />
              <address className="not-italic leading-relaxed">
                {settings?.address || BRAND.address}
                <br />
                <span className="text-[#DFC896]/90">
                  {settings?.landmark || BRAND.landmark}
                </span>
              </address>
            </div>
            <div className="space-y-2">
              <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#FAF6F0]/50">
                Booking &amp; Enquiry Numbers
              </p>
              {phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 text-sm text-[#FAF6F0]/88 transition-colors hover:text-[#DFC896]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C8A96A]" />
                  <span className="tracking-wide">{phone}</span>
                </a>
              ))}
            </div>
            {settings?.email && (
              <a
                href={`mailto:${settings.email}`}
                className="block text-sm text-[#FAF6F0]/75 hover:text-[#DFC896] transition-colors"
              >
                {settings.email}
              </a>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-5 border-t border-[#C8A96A]/18 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 text-xs text-[#FAF6F0]/55">
            <p suppressHydrationWarning>
              &copy; {new Date().getFullYear()} {BRAND.name}, Fatehpur. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <Link href="/privacy-policy" className="hover:text-[#DFC896] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#DFC896] transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link href="/cancellation-policy" className="hover:text-[#DFC896] transition-colors">
                Cancellation Policy
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="self-start sm:self-auto inline-flex items-center gap-2 border border-[#C8A96A]/35 px-4 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#DFC896] transition-all hover:border-[#C8A96A] hover:bg-[#4A0E1C]/60 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
