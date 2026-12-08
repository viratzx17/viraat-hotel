import type { PoolPackage, PoolTimeSlot } from "@/lib/types";

/**
 * ============================================================================
 * VIRAAT HOTEL & RESTAURANT — EDITABLE SWIMMING POOL TIMINGS & PACKAGES
 * ============================================================================
 * - Replace slot `startTime`/`endTime` and set `isConfigured: true` once
 *   official seasonal timings are confirmed by management.
 * - Set `price` to a number (INR) to activate automatic estimated package cost
 *   calculations on `/booking/pool`. Leave `null` for "Rate on Request".
 * - Choose `pricingUnit: "per_guest"` or `"per_session"` for accurate totals.
 */

export const POOL_SLOTS_CONFIG: PoolTimeSlot[] = [
  {
    id: 1,
    label: "Morning Session",
    startTime: "Confirmed on WhatsApp",
    endTime: "Morning Slot",
    maxCapacity: null,
    isConfigured: false,
    isActive: true,
    notes: "Official morning slot timing & capacity confirmed directly via WhatsApp.",
    sortOrder: 1,
  },
  {
    id: 2,
    label: "Afternoon Session",
    startTime: "Confirmed on WhatsApp",
    endTime: "Afternoon Slot",
    maxCapacity: null,
    isConfigured: false,
    isActive: true,
    notes: "Official afternoon slot timing & capacity confirmed directly via WhatsApp.",
    sortOrder: 2,
  },
  {
    id: 3,
    label: "Evening Session",
    startTime: "Confirmed on WhatsApp",
    endTime: "Evening Slot",
    maxCapacity: null,
    isConfigured: false,
    isActive: true,
    notes: "Official evening slot timing & capacity confirmed directly via WhatsApp.",
    sortOrder: 3,
  },
];

export const POOL_PACKAGES_CONFIG: PoolPackage[] = [
  {
    id: 1,
    name: "Individual / Standard Session",
    description:
      "Single-session swimming pool entry enquiry. Exact duration, inclusions, and entry tariff are confirmed directly by VIRAAT management.",
    durationLabel: "Per Session Slot",
    price: null,
    pricingUnit: "per_guest",
    maxGuests: null,
    inclusions: ["Direct confirmation of slot timing & inclusions via WhatsApp"],
    isActive: true,
    sortOrder: 1,
  },
  {
    id: 2,
    name: "Family & Group Pool Booking",
    description:
      "Coordinated swimming pool enquiry for families and small groups. Guest limits and applicable rates are confirmed by the hotel.",
    durationLabel: "Per Session Slot",
    price: null,
    pricingUnit: "per_session",
    maxGuests: null,
    inclusions: ["Group slot coordination directly with our front desk"],
    isActive: true,
    sortOrder: 2,
  },
  {
    id: 3,
    name: "Private Celebration Pool Session",
    description:
      "Enquire for exclusive poolside bookings for birthdays, weekend get-togethers, or private family occasions.",
    durationLabel: "Custom Duration (Confirmed by Hotel)",
    price: null,
    pricingUnit: "per_session",
    maxGuests: null,
    inclusions: ["Custom arrangements finalized directly with hotel management"],
    isActive: true,
    sortOrder: 3,
  },
];
