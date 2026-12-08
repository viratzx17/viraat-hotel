import {
  CONTACT_CONFIG,
  getContactLineByWhatsapp,
  getDefaultContactForCategory,
  type ContactLine,
  type WhatsappRouteCategory,
} from "@/config/contact";

/**
 * ============================================================================
 * REUSABLE FRONTEND WHATSAPP CLICK-TO-CHAT HELPER
 * ============================================================================
 * Uses ONLY the official WhatsApp click-to-chat URL format:
 *   https://wa.me/{PHONE_NUMBER}?text={URL_ENCODED_MESSAGE}
 *
 * Works natively on Android, iOS, macOS, Windows, and WhatsApp Web.
 * Never sends messages automatically — the customer always reviews the
 * prefilled message and presses Send inside WhatsApp.
 *
 * Contains 8 dedicated prefilled message templates:
 *   1. Room Booking (`room`)
 *   2. Swimming Pool Booking (`pool`)
 *   3. Wedding Enquiry (`wedding`)
 *   4. Engagement Enquiry (`engagement`)
 *   5. Birthday Party (`birthday`)
 *   6. Anniversary Celebration (`anniversary`)
 *   7. Weekend Party (`weekend_party`)
 *   8. General Enquiry (`general_event` / `contact`)
 */

export interface WhatsappPayload {
  category: WhatsappRouteCategory;
  contact: ContactLine;
  message: string;
  url: string;
}

function formatDateReadable(iso?: string): string {
  if (!iso) return "To be discussed";
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

function formatInrSafe(
  amount: number | null | undefined,
  fallback: string
): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return fallback;
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function resolveContact(
  category: WhatsappRouteCategory,
  overrideNumber?: string
): ContactLine {
  if (overrideNumber && overrideNumber.replace(/[^0-9]/g, "").length >= 10) {
    return getContactLineByWhatsapp(overrideNumber);
  }
  return getDefaultContactForCategory(category);
}

export function createWhatsappUrl(number: string, message: string): string {
  const digits =
    number.replace(/[^0-9]/g, "") || CONTACT_CONFIG.phones[0].whatsapp;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/* ---------------- 1. ROOM BOOKING TEMPLATE ---------------- */
export interface RoomWhatsappInput {
  overrideNumber?: string;
  referenceId?: string;
  customerName: string;
  customerPhone: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  adults: number;
  children: number;
  roomCategory: string;
  roomsCount?: number;
  arrivalTime?: string;
  estimatedPrice?: number | null;
  specialRequests?: string;
}

export function createRoomBookingWhatsapp(
  input: RoomWhatsappInput
): WhatsappPayload {
  const contact = resolveContact("room", input.overrideNumber);
  const totalGuests = input.adults + input.children;
  const guestText = `${totalGuests} (${input.adults} ${
    input.adults === 1 ? "Adult" : "Adults"
  }${
    input.children > 0
      ? `, ${input.children} ${input.children === 1 ? "Child" : "Children"}`
      : ""
  })`;

  const lines = [
    `Hello ${CONTACT_CONFIG.brandName},`,
    "I would like to enquire about a room booking.",
    "",
    input.referenceId ? `Reference ID: ${input.referenceId}` : null,
    `Name: ${input.customerName}`,
    `Phone: ${input.customerPhone}`,
    `Check-in: ${formatDateReadable(input.checkInDate)} (${input.checkInDate})`,
    `Check-out: ${formatDateReadable(input.checkOutDate)} (${input.checkOutDate})`,
    `Nights: ${input.nights} ${input.nights === 1 ? "Night" : "Nights"}`,
    input.arrivalTime ? `Preferred Arrival: ${input.arrivalTime}` : null,
    `Guests: ${guestText}`,
    `Room Category: ${input.roomCategory}${
      input.roomsCount && input.roomsCount > 1
        ? ` (${input.roomsCount} Rooms)`
        : ""
    }`,
    `Estimated Price: ${formatInrSafe(
      input.estimatedPrice,
      "Tariff on Request (To be confirmed by hotel)"
    )}`,
    `Special Requests: ${input.specialRequests?.trim() || "None"}`,
    "",
    "Please confirm availability and booking details.",
    "Thank you.",
  ].filter((l): l is string => l !== null);

  const message = lines.join("\n");
  return {
    category: "room",
    contact,
    message,
    url: createWhatsappUrl(contact.whatsapp, message),
  };
}

/* ---------------- 2. SWIMMING POOL BOOKING TEMPLATE ---------------- */
export interface PoolWhatsappInput {
  overrideNumber?: string;
  referenceId?: string;
  customerName: string;
  customerPhone: string;
  preferredDate: string;
  timeSlot: string;
  guests: number;
  selectedPackage: string;
  estimatedPrice?: number | null;
  additionalRequests?: string;
}

export function createPoolBookingWhatsapp(
  input: PoolWhatsappInput
): WhatsappPayload {
  const contact = resolveContact("pool", input.overrideNumber);
  const lines = [
    `Hello ${CONTACT_CONFIG.brandName},`,
    "I would like to enquire about a swimming pool booking.",
    "",
    input.referenceId ? `Reference ID: ${input.referenceId}` : null,
    `Name: ${input.customerName}`,
    `Contact Number: ${input.customerPhone}`,
    `Preferred Date: ${formatDateReadable(input.preferredDate)} (${input.preferredDate})`,
    `Preferred Time Slot: ${input.timeSlot}`,
    `Number of Guests: ${input.guests}`,
    `Selected Package: ${input.selectedPackage}`,
    `Estimated Package Cost: ${formatInrSafe(
      input.estimatedPrice,
      "Rate on Request (To be confirmed by hotel)"
    )}`,
    `Additional Requests: ${input.additionalRequests?.trim() || "None"}`,
    "",
    "Please confirm slot availability, timings, and booking details.",
    "Thank you.",
  ].filter((l): l is string => l !== null);

  const message = lines.join("\n");
  return {
    category: "pool",
    contact,
    message,
    url: createWhatsappUrl(contact.whatsapp, message),
  };
}

/* -------- 3–8. WEDDING, ENGAGEMENT, BIRTHDAY, ANNIVERSARY, WEEKEND PARTY & GENERAL TEMPLATES -------- */
export interface EventWhatsappInput {
  category:
    | "wedding"
    | "engagement"
    | "birthday"
    | "anniversary"
    | "weekend_party"
    | "general_event";
  overrideNumber?: string;
  referenceId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  preferredDate: string;
  preferredTime?: string;
  expectedGuests: number;
  packageName?: string | null;
  estimatedPrice?: number | null;
  venueRequirements?: string;
  additionalRequests?: string;
}

const EVENT_TEMPLATE_COPY: Record<
  EventWhatsappInput["category"],
  { intro: string; label: string; closing: string }
> = {
  wedding: {
    intro: "I would like to enquire about hosting a Wedding Ceremony / Reception.",
    label: "Wedding Enquiry",
    closing:
      "Please share venue availability, wedding package options, and a convenient time for a consultation.",
  },
  engagement: {
    intro: "I would like to enquire about hosting an Engagement / Ring Ceremony.",
    label: "Engagement Enquiry",
    closing:
      "Please confirm venue availability and share engagement celebration details.",
  },
  birthday: {
    intro: "I would like to enquire about a Birthday Party Celebration.",
    label: "Birthday Party",
    closing:
      "Please share availability, timings, and birthday party package details.",
  },
  anniversary: {
    intro: "I would like to enquire about a Marriage Anniversary Celebration.",
    label: "Anniversary Celebration",
    closing:
      "Please confirm availability and share anniversary venue and arrangement options.",
  },
  weekend_party: {
    intro: "I would like to enquire about hosting a Weekend / Group Party.",
    label: "Weekend Party",
    closing:
      "Please confirm available timings, capacity, and weekend party package details.",
  },
  general_event: {
    intro: "I would like to make a General Event / Private Function enquiry.",
    label: "General Enquiry",
    closing:
      "Please confirm availability and share further booking details.",
  },
};

export function createEventEnquiryWhatsapp(
  input: EventWhatsappInput
): WhatsappPayload {
  const contact = resolveContact(input.category, input.overrideNumber);
  const tpl = EVENT_TEMPLATE_COPY[input.category];

  const lines = [
    `Hello ${CONTACT_CONFIG.brandName},`,
    tpl.intro,
    "",
    input.referenceId ? `Enquiry Reference: ${input.referenceId}` : null,
    `Enquiry Type: ${tpl.label}`,
    `Name: ${input.customerName}`,
    `Phone: ${input.customerPhone}`,
    input.customerEmail?.trim() ? `Email: ${input.customerEmail.trim()}` : null,
    `Preferred Date: ${formatDateReadable(input.preferredDate)} (${input.preferredDate})`,
    input.preferredTime ? `Preferred Timing: ${input.preferredTime}` : null,
    `Expected Guests: ${input.expectedGuests}`,
    input.packageName ? `Selected Package: ${input.packageName}` : null,
    input.packageName
      ? `Package Tariff: ${formatInrSafe(input.estimatedPrice, "Custom Quotation")}`
      : null,
    `Venue Requirements: ${input.venueRequirements?.trim() || "To be discussed"}`,
    `Additional Requests: ${input.additionalRequests?.trim() || "None"}`,
    "",
    tpl.closing,
    "Thank you.",
  ].filter((l): l is string => l !== null);

  const message = lines.join("\n");
  return {
    category: input.category,
    contact,
    message,
    url: createWhatsappUrl(contact.whatsapp, message),
  };
}

/* ---------------- GENERAL CONTACT ENQUIRY TEMPLATE ---------------- */
export interface ContactWhatsappInput {
  overrideNumber?: string;
  referenceId?: string;
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
}

export function createGeneralContactWhatsapp(
  input: ContactWhatsappInput
): WhatsappPayload {
  const contact = resolveContact("contact", input.overrideNumber);
  const lines = [
    `Hello ${CONTACT_CONFIG.brandName},`,
    "I have a general enquiry from your website.",
    "",
    input.referenceId ? `Enquiry Reference: ${input.referenceId}` : null,
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    input.email?.trim() ? `Email: ${input.email.trim()}` : null,
    `Subject: ${input.subject}`,
    `Message: ${input.message}`,
    "",
    "Thank you.",
  ].filter((l): l is string => l !== null);

  const message = lines.join("\n");
  return {
    category: "contact",
    contact,
    message,
    url: createWhatsappUrl(contact.whatsapp, message),
  };
}

/* ---------------- QUICK ONE-TAP CATEGORY LINK ---------------- */
export function createQuickWhatsappUrl(params: {
  category?: WhatsappRouteCategory;
  label?: string;
  overrideNumber?: string;
  date?: string;
  guests?: string | number;
  details?: string;
  referenceId?: string;
}): string {
  const routeCat: WhatsappRouteCategory = params.category ?? "contact";
  const contact = resolveContact(routeCat, params.overrideNumber);
  const lines = [
    `Hello ${CONTACT_CONFIG.brandName},`,
    params.label
      ? `I would like to enquire about: ${params.label}.`
      : "I would like to make a booking enquiry.",
    "",
    params.referenceId ? `Reference ID: ${params.referenceId}` : null,
    params.date ? `Preferred Date: ${params.date}` : null,
    params.guests ? `Expected Guests: ${params.guests}` : null,
    params.details ? `Details: ${params.details}` : null,
    "",
    "Please share availability and booking details.",
    "Thank you.",
  ].filter((l): l is string => l !== null);

  return createWhatsappUrl(contact.whatsapp, lines.join("\n"));
}

/**
 * Safely opens WhatsApp Click-to-Chat across desktop and mobile browsers.
 * Avoids passing `"noopener"` in windowFeatures (which per HTML spec forces
 * `window.open` to return `null` even when the tab DID open), and instead
 * clears `popup.opener = null` immediately for security while accurately
 * detecting real popup blockers.
 * Does NOT auto-send; user reviews the message and presses Send in WhatsApp.
 */
export function openWhatsappClickToChat(url: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const popup = window.open(url, "_blank");
    if (popup) {
      try {
        popup.opener = null;
      } catch {
        // cross-origin opener already isolated
      }
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
