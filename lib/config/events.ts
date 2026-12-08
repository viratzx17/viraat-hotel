import type { EventPackage, PartyFormatConfig } from "@/lib/types";

/**
 * ============================================================================
 * VIRAAT HOTEL & RESTAURANT — EDITABLE WEDDINGS, EVENTS & PARTIES CONFIG
 * ============================================================================
 * Update package titles, images, descriptions, timings, facilities, capacities,
 * and optional INR prices here. Set `price: null` for "Custom Quotation".
 */

export const EVENT_PACKAGES_CONFIG: EventPackage[] = [
  {
    id: 1,
    slug: "royal-wedding-ceremonies",
    name: "Wedding Ceremonies",
    category: "wedding",
    shortDescription:
      "Timeless settings and bespoke hospitality coordination for grand Indian weddings, varmala evenings, and receptions.",
    description:
      "Celebrate your union with warmth, grace, and attentive planning at VIRAAT HOTEL & RESTAURANT in Fatehpur. Every wedding enquiry is handled personally by our events desk via WhatsApp and phone to discuss venue spaces, guest capacity, decor preferences, accommodation blocks, and tailored tariffs.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    timingLabel: "Daytime & Evening (By Arrangement)",
    price: null,
    highlights: [
      "Personalised wedding consultation with management",
      "Coordinated guest accommodation enquiries",
      "Custom venue & ceremony layout discussion",
    ],
    imageUrl: "/images/wedding-lawn.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 1,
  },
  {
    id: 2,
    slug: "engagement-ceremonies",
    name: "Engagement Ceremonies",
    category: "engagement",
    shortDescription:
      "Refined indoor and outdoor celebration spaces tailored for ring ceremonies, sagan, and family blessings.",
    description:
      "Mark the beginning of a new chapter in an atmosphere of royal elegance. Share your preferred date and guest count on WhatsApp to confirm venue availability and bespoke engagement package options directly with our team.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    timingLabel: "Morning, Afternoon & Evening Slots",
    price: null,
    highlights: [
      "Dedicated ring ceremony & stage planning guidance",
      "Flexible indoor/outdoor seating discussions",
      "Direct WhatsApp & front-desk coordination",
    ],
    imageUrl: "/images/banquet-hall.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 2,
  },
  {
    id: 3,
    slug: "marriage-anniversaries",
    name: "Marriage Anniversaries",
    category: "anniversary",
    shortDescription:
      "Intimate milestone dinners and grand silver or golden jubilee gatherings hosted with heartfelt warmth.",
    description:
      "Honour cherished years together with an unforgettable anniversary gathering for close friends and extended family. Exact setup options and package pricing are customized to your celebration.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    timingLabel: "Lunch & Evening Celebrations",
    price: null,
    highlights: [
      "Intimate family gatherings or large milestone receptions",
      "Tailored seating & decor guidance",
      "Optional overnight suite enquiries",
    ],
    imageUrl: "/images/banquet-hall.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 3,
  },
  {
    id: 4,
    slug: "birthday-celebrations",
    name: "Birthday Celebrations",
    category: "birthday",
    shortDescription:
      "Joyful birthday gatherings for children, milestone birthdays, and evening celebrations with loved ones.",
    description:
      "From vibrant family birthday evenings to refined milestone soirées, send your birthday reservation enquiry on WhatsApp and our team will share available spaces and official package details.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    timingLabel: "Daytime & Twilight Sessions",
    price: null,
    highlights: [
      "Customisable celebration setups",
      "Evening & daytime event enquiry support",
      "Option to pair with group stay enquiries",
    ],
    imageUrl: "/images/celebration-party.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 4,
  },
  {
    id: 5,
    slug: "weekend-parties",
    name: "Weekend Parties",
    category: "weekend_party",
    shortDescription:
      "Elevated twilight get-togethers, friend reunions, and relaxed weekend celebrations in a distinguished setting.",
    description:
      "Host a memorable weekend gathering at VIRAAT HOTEL & RESTAURANT. Enquire on WhatsApp with your preferred date and group size so our management can confirm slot availability and tailored packages.",
    venueArea: "Resort & Lounge areas (Confirmed on enquiry)",
    capacityLabel: "Confirmed on enquiry",
    timingLabel: "Weekend Afternoons & Evenings",
    price: null,
    highlights: [
      "Evening lounge & outdoor gathering enquiries",
      "Dedicated group reservation coordinator",
      "Tailored celebration options via WhatsApp",
    ],
    imageUrl: "/images/celebration-party.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 5,
  },
  {
    id: 6,
    slug: "family-functions",
    name: "Family Functions",
    category: "family_function",
    shortDescription:
      "Gracious hosting for traditional family ceremonies, festive gatherings, and multi-generational reunions.",
    description:
      "Bring generations together at VIRAAT HOTEL & RESTAURANT on GT Road, Fatehpur. Contact our team on WhatsApp to plan comfortable spaces for rituals, blessings, and family gatherings.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    timingLabel: "Flexible Ceremony Hours",
    price: null,
    highlights: [
      "Welcoming hospitality for elders and children",
      "Easy highway access near Medical College, Fatehpur",
      "Tailored event planning support",
    ],
    imageUrl: "/images/resort-grounds.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 6,
  },
  {
    id: 7,
    slug: "private-celebrations",
    name: "Private Events",
    category: "private_party",
    shortDescription:
      "Discreet, comfortable spaces designed for private functions, alumni reunions, farewells, and intimate occasions.",
    description:
      "Whether celebrating a personal milestone, hosting a formal meeting, or gathering close guests, our team coordinates private event enquiries based on your date, guest count, and specific preferences.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    timingLabel: "Custom Schedule (Confirmed on WhatsApp)",
    price: null,
    highlights: [
      "Private gathering consultation",
      "Flexible seating layout discussion",
      "Attentive hospitality assistance",
    ],
    imageUrl: "/images/dining-ambiance.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 7,
  },
  {
    id: 8,
    slug: "special-events",
    name: "Special Events",
    category: "special_event",
    shortDescription:
      "Corporate meetings, felicitation ceremonies, festive evenings, and bespoke community gatherings.",
    description:
      "Share the details of your upcoming special event directly on WhatsApp and our management will provide verified availability, venue options, and formal quotations.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    timingLabel: "Full Day / Half Day (By Arrangement)",
    price: null,
    highlights: [
      "Formal seating & event coordination",
      "Custom event itinerary assistance",
      "Direct management response",
    ],
    imageUrl: "/images/hero-palace.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 8,
  },
];

export const PARTY_FORMATS_CONFIG: PartyFormatConfig[] = [
  {
    id: "weekend-parties",
    title: "Weekend Parties",
    bookingCategory: "weekend_party",
    image: "/images/celebration-party.jpg",
    isPlaceholderVisual: true,
    description:
      "Atmospheric twilight gatherings for friends, reunions, and relaxed weekend evenings with dedicated host coordination.",
    capacity: "Confirmed on WhatsApp",
    timings: "Weekend Afternoon / Evening (By Arrangement)",
    facilities: [
      "Dedicated celebration coordination",
      "Indoor or outdoor space discussion",
      "Custom group arrangement enquiry",
    ],
  },
  {
    id: "birthday-parties",
    title: "Birthday Parties",
    bookingCategory: "birthday",
    image: "/images/banquet-hall.jpg",
    isPlaceholderVisual: true,
    description:
      "Memorable children's birthdays, surprise evenings, and milestone birthday celebrations tailored to your guest count.",
    capacity: "Confirmed on WhatsApp",
    timings: "Daytime & Evening Slots (Confirmed by Hotel)",
    facilities: [
      "Theme & stage layout guidance",
      "Family-friendly seating options",
      "Direct front-desk enquiry support",
    ],
  },
  {
    id: "private-parties",
    title: "Private Parties",
    bookingCategory: "general_event",
    image: "/images/dining-ambiance.jpg",
    isPlaceholderVisual: true,
    description:
      "Discreet, sophisticated spaces tailored for private milestone gatherings, promotion celebrations, and intimate evenings.",
    capacity: "Confirmed on WhatsApp",
    timings: "Custom Hours (Confirmed on Enquiry)",
    facilities: [
      "Discreet private consultation",
      "Flexible seating arrangements",
      "Optional room stay enquiries",
    ],
  },
  {
    id: "family-gatherings",
    title: "Family Gatherings",
    bookingCategory: "general_event",
    image: "/images/resort-grounds.jpg",
    isPlaceholderVisual: true,
    description:
      "Warm, welcoming environments for extended families to celebrate festivals, blessings, and joyful get-togethers in Fatehpur.",
    capacity: "Confirmed on WhatsApp",
    timings: "Morning, Afternoon & Evening (By Arrangement)",
    facilities: [
      "Easy GT Road access near Medical College",
      "Comfortable layout for elders & children",
      "Personalised hospitality guidance",
    ],
  },
  {
    id: "group-celebrations",
    title: "Group Celebrations",
    bookingCategory: "weekend_party",
    image: "/images/pool-resort.jpg",
    isPlaceholderVisual: true,
    description:
      "Alumni reunions, farewell evenings, collegiate socials, and group outings paired with custom stay or pool enquiries.",
    capacity: "Confirmed on WhatsApp",
    timings: "Flexible Day / Evening Sessions",
    facilities: [
      "Option to combine with pool enquiries",
      "Coordinated group check-in guidance",
      "Dedicated WhatsApp celebration desk",
    ],
  },
];
