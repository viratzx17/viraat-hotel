"use client";

import React, { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Info,
  MessageCircle,
} from "lucide-react";
import type { EventPackage } from "@/lib/types";
import {
  CONTACT_CONFIG,
  getDefaultContactForCategory,
} from "@/config/contact";
import { ENQUIRY_READY_NOTICE } from "@/lib/constants";
import {
  addDaysIso,
  formatDisplayDate,
  formatINR,
  generateReferenceId,
  getTodayIso,
  isValidEmailInput,
  isValidPhoneInput,
  saveLocalEnquiryRef,
} from "@/lib/utils";
import {
  createEventEnquiryWhatsapp,
  openWhatsappClickToChat,
  type EventWhatsappInput,
} from "@/lib/whatsapp";

type EventCategoryValue = EventWhatsappInput["category"];

const EVENT_CATEGORY_OPTIONS: { value: EventCategoryValue; label: string }[] = [
  { value: "wedding", label: "Wedding Enquiry (Ceremony / Reception)" },
  { value: "engagement", label: "Engagement Enquiry (Ring Ceremony)" },
  { value: "anniversary", label: "Anniversary Celebration" },
  { value: "birthday", label: "Birthday Party" },
  { value: "weekend_party", label: "Weekend Party / Group Celebration" },
  {
    value: "general_event",
    label: "Family Function / Private Event / General Enquiry",
  },
];

interface EventEnquiryFormProps {
  packages?: EventPackage[];
  defaultCategory?: EventCategoryValue;
  heading?: string;
  subheading?: string;
}

export function EventEnquiryForm({
  packages = [],
  defaultCategory = "wedding",
  heading = "Submit Your Celebration Enquiry",
  subheading = "Share your preferred date, guest count, and venue preferences. All requests are handled as enquiries and confirmed directly by VIRAAT HOTEL & RESTAURANT on WhatsApp.",
}: EventEnquiryFormProps) {
  const searchParams = useSearchParams();
  const today = getTodayIso();

  const paramCat = searchParams.get("category");
  const initialCat: EventCategoryValue = EVENT_CATEGORY_OPTIONS.some(
    (c) => c.value === paramCat
  )
    ? (paramCat as EventCategoryValue)
    : defaultCategory;

  const paramDate = searchParams.get("date");
  const paramGuests = searchParams.get("guests");
  const paramPkg = searchParams.get("packageId");

  const [category, setCategory] = useState<EventCategoryValue>(initialCat);
  const [deskOverride, setDeskOverride] = useState<string>("");
  const [eventPackageId, setEventPackageId] = useState<string>(
    paramPkg && /^\d+$/.test(paramPkg) ? paramPkg : ""
  );
  const [bookingDate, setBookingDate] = useState(
    paramDate && paramDate >= today ? paramDate : addDaysIso(today, 14)
  );
  const [bookingTime, setBookingTime] = useState("Evening (07:00 PM onwards)");
  const [guestCount, setGuestCount] = useState(
    paramGuests && Number(paramGuests) > 0 ? Number(paramGuests) : 80
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [venueRequirements, setVenueRequirements] = useState("");
  const [additionalRequests, setAdditionalRequests] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    categoryLabel: string;
    bookingDate: string;
    guestCount: number;
    message: string;
    whatsappUrl: string;
    deskDisplay: string;
    deskLabel: string;
    popupOpened: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const lastSubmitRef = useRef(0);

  const recommendedDesk = useMemo(
    () => getDefaultContactForCategory(category),
    [category]
  );
  const activeDeskWhatsapp = deskOverride || recommendedDesk.whatsapp;

  const selectedCategoryLabel =
    EVENT_CATEGORY_OPTIONS.find((o) => o.value === category)?.label || category;

  const selectedPackage = packages.find(
    (p) => String(p.id) === eventPackageId
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidPhoneInput(customerPhone)) {
      setError("Please enter a valid 10+ digit phone number.");
      return;
    }
    if (customerEmail.trim() && !isValidEmailInput(customerEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (bookingDate < today) {
      setError("Preferred event date cannot be in the past.");
      return;
    }
    if (guestCount < 1) {
      setError("Please enter expected number of guests.");
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < 500) return;
    lastSubmitRef.current = now;

    setError(null);
    const referenceId = generateReferenceId(category);

    const payload = createEventEnquiryWhatsapp({
      category,
      overrideNumber: activeDeskWhatsapp,
      referenceId,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim() || undefined,
      preferredDate: bookingDate,
      preferredTime: bookingTime,
      expectedGuests: guestCount,
      packageName: selectedPackage?.name ?? null,
      estimatedPrice: selectedPackage?.price ?? null,
      venueRequirements: venueRequirements.trim() || undefined,
      additionalRequests: additionalRequests.trim() || undefined,
    });

    const popupOpened = openWhatsappClickToChat(payload.url);

    saveLocalEnquiryRef({
      referenceId,
      category,
      categoryLabel: selectedCategoryLabel,
      bookingDate,
      guestCount,
      summary: selectedPackage?.name || venueRequirements.trim() || undefined,
      deskDisplay: payload.contact.display,
      deskWhatsapp: payload.contact.whatsapp,
      createdAt: new Date().toISOString(),
    });

    setReceipt({
      referenceId,
      categoryLabel: selectedCategoryLabel,
      bookingDate,
      guestCount,
      message: payload.message,
      whatsappUrl: payload.url,
      deskDisplay: payload.contact.display,
      deskLabel: payload.contact.label,
      popupOpened,
    });
  };

  if (receipt) {
    return (
      <div className="border border-[#C8A96A]/50 bg-white p-8 sm:p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C8A96A] bg-[#FAF6F0] text-[#7A5E2A]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A5E2A]">
          Enquiry Ready · Pending Hotel Confirmation
        </p>
        <h3 className="mt-2 font-serif text-3xl text-[#2A0810]">
          Thank You, {customerName}
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm font-medium text-[#2A0810]">
          {ENQUIRY_READY_NOTICE}
        </p>
        <p className="mx-auto mt-2 max-w-lg text-xs text-[#5E5154]">
          {receipt.popupOpened
            ? `WhatsApp opened for ${receipt.deskLabel} (${receipt.deskDisplay}) for ${formatDisplayDate(
                receipt.bookingDate
              )}. Review your message and press Send inside WhatsApp.`
            : `Tap "Open WhatsApp & Send" below to contact ${receipt.deskLabel} (${receipt.deskDisplay}) for ${formatDisplayDate(
                receipt.bookingDate
              )}.`}
        </p>

        <div className="mx-auto mt-6 flex max-w-md flex-col sm:flex-row items-center justify-between gap-3 border border-[#C8A96A]/45 bg-[#FAF6F0] px-5 py-4 text-left">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#5E5154]">
              Temporary Enquiry Reference
            </div>
            <div className="font-mono text-lg font-bold text-[#2A0810]">
              {receipt.referenceId}
            </div>
          </div>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard
                .writeText(receipt.referenceId)
                .catch(() => {});
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            className="inline-flex items-center gap-1.5 border border-[#2A0810]/25 bg-white px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2A0810] cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        <div className="mt-6 border border-[#2A0810]/12 bg-[#FAF6F0]/70 p-4 text-left">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A5E2A]">
            Prefilled WhatsApp Message ({receipt.deskDisplay})
          </p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#2A0810]">
            {receipt.message}
          </pre>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={receipt.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0]"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            <span>Open WhatsApp &amp; Send</span>
          </a>
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="inline-flex items-center border border-[#2A0810]/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A0810] cursor-pointer"
          >
            Edit / Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#2A0810]/14 bg-white p-6 sm:p-9 space-y-5 shadow-sm"
    >
      <div>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
          {heading}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5E5154]">
          {subheading}
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2 border border-rose-700/25 bg-rose-50 p-3.5 text-xs text-rose-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Customer Name *
          </label>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your full name"
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Email (Optional)
          </label>
          <input
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            placeholder="you@example.com"
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Event Category *
          </label>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as EventCategoryValue);
              setDeskOverride("");
            }}
            className="input-luxury"
          >
            {EVENT_CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Preferred Date *
          </label>
          <input
            type="date"
            min={today}
            required
            value={bookingDate}
            onChange={(e) => setBookingDate(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
          <div className="min-w-0">
            <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
              Preferred Timing
            </label>
            <select
              value={bookingTime}
              onChange={(e) => setBookingTime(e.target.value)}
              className="input-luxury"
            >
              {[
                "Morning Ceremony",
                "Afternoon / Daytime",
                "Evening (07:00 PM onwards)",
                "Full Day & Evening",
                "Flexible / To Discuss",
              ].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
              Expected Guests *
            </label>
            <input
              type="number"
              min={1}
              max={10000}
              required
              value={guestCount}
              onChange={(e) =>
                setGuestCount(Math.max(1, Number(e.target.value) || 1))
              }
              className="input-luxury"
            />
          </div>
        </div>

        {packages.length > 0 && (
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
              Preferred Package (Optional)
            </label>
            <select
              value={eventPackageId}
              onChange={(e) => setEventPackageId(e.target.value)}
              className="input-luxury"
            >
              <option value="">Custom Consultation / No Specific Package</option>
              {packages.map((p) => (
                <option key={p.id} value={String(p.id)}>
                  {p.name} — {formatINR(p.price, "Custom Quotation")}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Venue Requirements
          </label>
          <input
            type="text"
            value={venueRequirements}
            onChange={(e) => setVenueRequirements(e.target.value)}
            placeholder="e.g. Outdoor lawn, indoor banquet hall, poolside evening setup, daytime ceremony"
            className="input-luxury"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Additional Requests
          </label>
          <textarea
            rows={4}
            value={additionalRequests}
            onChange={(e) => setAdditionalRequests(e.target.value)}
            placeholder="e.g. Guest room block, ceremony itinerary, decor consultation, seating preferences..."
            className="input-luxury"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            WhatsApp Contact Desk (Auto-Selected by Category)
          </label>
          <select
            value={activeDeskWhatsapp}
            onChange={(e) => setDeskOverride(e.target.value)}
            className="input-luxury"
          >
            {CONTACT_CONFIG.phones.map((line) => (
              <option key={line.whatsapp} value={line.whatsapp}>
                {line.display} — {line.label}
                {line.whatsapp === recommendedDesk.whatsapp
                  ? " (Recommended)"
                  : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-start gap-2.5 border border-[#C8A96A]/40 bg-[#FAF6F0] p-3.5 text-xs text-[#5E5154]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7E42]" />
        <span>
          Clicking submit creates a temporary enquiry reference and opens
          WhatsApp directly with a dedicated template for{" "}
          <strong>{selectedCategoryLabel}</strong> routed to{" "}
          <strong>
            {
              CONTACT_CONFIG.phones.find(
                (p) => p.whatsapp === activeDeskWhatsapp
              )?.display
            }
          </strong>
          . Review the message and press Send inside WhatsApp.
        </span>
      </div>

      <button
        type="submit"
        className="btn-royal w-full inline-flex items-center justify-center gap-2 bg-[#2A0810] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] hover:bg-[#4A0E1C] cursor-pointer"
      >
        <MessageCircle className="h-4 w-4 text-[#25D366]" />
        <span>Prepare WhatsApp Enquiry</span>
      </button>
    </form>
  );
}
