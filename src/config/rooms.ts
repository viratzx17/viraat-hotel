import type { Room } from "@/lib/types";

/**
 * ============================================================================
 * VIRAAT HOTEL & RESTAURANT — EDITABLE ROOMS & SUITES CONFIGURATION
 * ============================================================================
 * Update room names, images, descriptions, facilities, bedding, guest limits,
 * and `pricePerNight` (INR) below.
 *
 * NOTE ON PRICING:
 * - Set `pricePerNight: null` to display "Tariff on Request" (no invented rate).
 * - Set `pricePerNight: 4500` (any number in INR) to automatically display the
 *   nightly rate AND calculate estimated multi-night totals in `/booking/room`
 *   and inside the prefilled WhatsApp booking enquiry message.
 * - Replace `images` with real VIRAAT photos inside `public/images/` and change
 *   `isPlaceholderVisual` to `false`.
 */

export const ROOMS_CONFIG: Room[] = [
  {
    id: 1,
    slug: "deluxe-room",
    name: "Deluxe Room",
    category: "Deluxe",
    shortDescription:
      "Thoughtfully designed guest room category balancing serene comfort and refined Indian warmth. Enquire on WhatsApp for exact availability and tariff.",
    description:
      "An inviting accommodation category crafted for solo travellers, couples, and short business or family stays in Fatehpur. Send your preferred dates directly on WhatsApp so our front desk can confirm live availability, in-room specifications, and the applicable nightly tariff.",
    bedInfo: "King / Twin Bed (Confirmed on Enquiry)",
    maxAdults: 2,
    maxChildren: 1,
    maxOccupancy: 3,
    roomSize: "Confirmed on Enquiry",
    pricePerNight: null,
    totalUnits: null,
    isActive: true,
    isAvailable: true,
    isPlaceholderVisual: true,
    facilities: [
      "Direct front-desk & WhatsApp concierge support",
      "Housekeeping service (per hotel policy)",
      "Verified in-room amenities confirmed prior to stay",
    ],
    images: ["/images/suite-deluxe.jpg", "/images/dining-ambiance.jpg"],
    sortOrder: 1,
  },
  {
    id: 2,
    slug: "royal-executive-suite",
    name: "Royal Executive Suite",
    category: "Suite",
    shortDescription:
      "Elevated suite category envisioned for distinguished stays, wedding hosts, and special occasions. Message us on WhatsApp for direct rate confirmation.",
    description:
      "Designed to reflect VIRAAT's signature burgundy, warm ivory, and champagne-gold aesthetic for memorable stays and bridal or VIP hosting. Share your dates on WhatsApp to confirm suite availability, layout specifications, and official nightly tariff directly with our team.",
    bedInfo: "King Bed (Confirmed on Enquiry)",
    maxAdults: 2,
    maxChildren: 2,
    maxOccupancy: 4,
    roomSize: "Confirmed on Enquiry",
    pricePerNight: null,
    totalUnits: null,
    isActive: true,
    isAvailable: true,
    isPlaceholderVisual: true,
    facilities: [
      "Priority concierge & wedding desk coordination",
      "Dedicated hospitality enquiry support",
      "Verified suite amenities confirmed prior to stay",
    ],
    images: ["/images/suite-royal.jpg", "/images/hero-palace.jpg"],
    sortOrder: 2,
  },
  {
    id: 3,
    slug: "family-grand-suite",
    name: "Family Grand Suite",
    category: "Family Suite",
    shortDescription:
      "Spacious suite category suited for families visiting Fatehpur for weddings, celebrations, and leisure getaways. Direct enquiry via WhatsApp.",
    description:
      "Created for travelling families and celebration groups seeking comfort and togetherness at VIRAAT HOTEL & RESTAURANT. Send your preferred stay dates and guest count on WhatsApp for prompt availability confirmation and official pricing from our front desk.",
    bedInfo: "Family Bedding (Confirmed on Enquiry)",
    maxAdults: 4,
    maxChildren: 2,
    maxOccupancy: 6,
    roomSize: "Confirmed on Enquiry",
    pricePerNight: null,
    totalUnits: null,
    isActive: true,
    isAvailable: true,
    isPlaceholderVisual: true,
    facilities: [
      "Ideal for wedding & family gathering stays",
      "Direct phone & WhatsApp reservation assistance",
      "Verified family suite amenities confirmed prior to stay",
    ],
    images: ["/images/suite-family.jpg", "/images/resort-grounds.jpg"],
    sortOrder: 3,
  },
];
