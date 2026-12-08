import { CONTACT_CONFIG } from "@/config/contact";

export const BRAND = {
  name: CONTACT_CONFIG.brandName,
  shortName: CONTACT_CONFIG.shortName,
  subtitle: CONTACT_CONFIG.subtitle,
  address: CONTACT_CONFIG.address,
  landmark: CONTACT_CONFIG.landmark,
  fullAddress: CONTACT_CONFIG.fullAddress,
  city: CONTACT_CONFIG.city,
  state: CONTACT_CONFIG.state,
  country: CONTACT_CONFIG.country,
  phones: CONTACT_CONFIG.phones.map((p) => ({
    id: p.id,
    label: p.label,
    department: p.department,
    display: p.display,
    href: p.telHref,
    raw: p.whatsapp,
  })),
  primaryWhatsapp: CONTACT_CONFIG.phones[0].whatsapp,
  mapsLinkUrl: CONTACT_CONFIG.googleMapsUrl,
} as const;

export const BOOKING_CATEGORIES = [
  { value: "room", label: "Room Booking", prefix: "RM" },
  { value: "pool", label: "Swimming Pool Booking", prefix: "PL" },
  { value: "wedding", label: "Wedding Enquiry", prefix: "WD" },
  { value: "engagement", label: "Engagement Enquiry", prefix: "EN" },
  { value: "birthday", label: "Birthday Party", prefix: "BD" },
  { value: "anniversary", label: "Anniversary Celebration", prefix: "AN" },
  { value: "weekend_party", label: "Weekend Party", prefix: "WP" },
  { value: "general_event", label: "General Enquiry", prefix: "EV" },
] as const;

export type BookingCategory = (typeof BOOKING_CATEGORIES)[number]["value"];

export const GALLERY_CATEGORIES = [
  { value: "all", label: "All Views" },
  { value: "exterior", label: "Hotel Exterior" },
  { value: "rooms", label: "Rooms" },
  { value: "pool", label: "Swimming Pool" },
  { value: "resort", label: "Resort" },
  { value: "weddings", label: "Weddings" },
  { value: "engagement", label: "Engagement" },
  { value: "birthday", label: "Birthday Celebrations" },
  { value: "celebrations", label: "Events" },
] as const;

export const EVENT_PACKAGE_CATEGORIES = [
  { value: "wedding", label: "Wedding Ceremonies", bookingCategory: "wedding" },
  { value: "engagement", label: "Engagement Ceremonies", bookingCategory: "engagement" },
  { value: "anniversary", label: "Marriage Anniversaries", bookingCategory: "anniversary" },
  { value: "birthday", label: "Birthday Celebrations", bookingCategory: "birthday" },
  { value: "family_function", label: "Family Functions", bookingCategory: "general_event" },
  { value: "private_party", label: "Private Events", bookingCategory: "general_event" },
  { value: "weekend_party", label: "Weekend Parties", bookingCategory: "weekend_party" },
  { value: "special_event", label: "Special Events", bookingCategory: "general_event" },
] as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Resort Experience", href: "/resort" },
  { label: "Swimming Pool", href: "/swimming-pool" },
  {
    label: "Weddings & Events",
    href: "/weddings-events",
    children: [
      { label: "Weddings & Grand Events", href: "/weddings-events" },
      { label: "Event Enquiry Form", href: "/event-enquiry" },
      { label: "Parties & Celebrations", href: "/celebrations" },
    ],
  },
  { label: "Celebrations", href: "/celebrations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const ENQUIRY_READY_NOTICE =
  "Your enquiry is ready. Please send the WhatsApp message to contact the hotel and confirm your reservation.";
