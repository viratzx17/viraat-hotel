/**
 * ============================================================================
 * VIRAAT HOTEL & RESTAURANT — EDITABLE CONTACT & WHATSAPP ROUTING CONFIG
 * ============================================================================
 * Update phone numbers, address details, external Google Maps directions link,
 * or which WhatsApp desk handles each enquiry category right here.
 *
 * Uses ONLY standard WhatsApp Click-to-Chat URLs (https://wa.me/NUMBER?text=...)
 * — NO WhatsApp Business API, NO access tokens, NO backend required.
 */

export interface ContactLine {
  id: "primary" | "events" | "leisure";
  label: string;
  department: string;
  display: string;
  telHref: string;
  /** Digits only with country code (no +, spaces, or dashes) for wa.me links */
  whatsapp: string;
}

export const CONTACT_CONFIG = {
  brandName: "VIRAAT HOTEL & RESTAURANT",
  shortName: "VIRAAT",
  subtitle: "HOTEL & RESTAURANT",
  address: "GT Road, Chitaura, Fatehpur, Uttar Pradesh, India",
  landmark: "Near Medical College",
  fullAddress:
    "GT Road, Chitaura, Near Medical College, Fatehpur, Uttar Pradesh, India",
  city: "Fatehpur",
  state: "Uttar Pradesh",
  country: "India",
  /** Optional official email — leave null if not published yet */
  email: null as string | null,
  /** Standard external Google Maps link (no Maps API key or iframe required) */
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=VIRAAT+Hotel+and+Restaurant+GT+Road+Chitaura+Near+Medical+College+Fatehpur+Uttar+Pradesh+India",
  directionsHighlights: [
    "Located directly on GT Road, Chitaura, Fatehpur",
    "Landmark: Near Government Medical College, Fatehpur",
    "Convenient highway access from Kanpur & Prayagraj routes",
  ],
  phones: [
    {
      id: "primary",
      label: "Front Desk & Room Reservations",
      department: "Rooms & General",
      display: "+91 9935209000",
      telHref: "tel:+919935209000",
      whatsapp: "919935209000",
    },
    {
      id: "events",
      label: "Weddings & Grand Events Desk",
      department: "Weddings & Anniversaries",
      display: "+91 9140737517",
      telHref: "tel:+919140737517",
      whatsapp: "919140737517",
    },
    {
      id: "leisure",
      label: "Swimming Pool & Parties Desk",
      department: "Pool & Celebrations",
      display: "+91 7652056454",
      telHref: "tel:+917652056454",
      whatsapp: "917652056454",
    },
  ] as ContactLine[],
  /**
   * Editable per-category default WhatsApp number mapping.
   * All three numbers are verified hotel contact lines; change any mapping
   * freely or guests can also pick an alternate desk directly before sending.
   */
  whatsappRouting: {
    room: "919935209000",
    pool: "917652056454",
    wedding: "919140737517",
    engagement: "919140737517",
    anniversary: "919140737517",
    birthday: "917652056454",
    weekend_party: "917652056454",
    general_event: "919935209000",
    contact: "919935209000",
  },
} as const;

export type WhatsappRouteCategory = keyof typeof CONTACT_CONFIG.whatsappRouting;

export function getContactLineByWhatsapp(whatsappNumber: string): ContactLine {
  const digits = whatsappNumber.replace(/[^0-9]/g, "");
  return (
    CONTACT_CONFIG.phones.find((p) => p.whatsapp === digits) ??
    CONTACT_CONFIG.phones[0]
  );
}

export function getDefaultContactForCategory(
  category: WhatsappRouteCategory
): ContactLine {
  const mapped = CONTACT_CONFIG.whatsappRouting[category] ?? "919935209000";
  return getContactLineByWhatsapp(mapped);
}
