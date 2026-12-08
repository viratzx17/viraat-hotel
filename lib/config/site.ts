import { CONTACT_CONFIG } from "./contact";
import type { SiteSettings } from "@/lib/types";

/**
 * ============================================================================
 * VIRAAT HOTEL & RESTAURANT — EDITABLE WEBSITE COPY, LOGO & IMAGES CONFIG
 * ============================================================================
 * Edit headlines, descriptions, logo path, hero image, highlights, policies,
 * and optional social links in one clean place.
 *
 * TO USE THE CLIENT'S ORIGINAL LOGO IMAGE FILE:
 * 1. Place the supplied high-resolution logo file inside `public/images/`
 *    (e.g. `public/images/viraat-logo.png` or `public/images/viraat-logo.svg`).
 * 2. Set `customLogoUrl: "/images/viraat-logo.png"` below.
 *    Its proportions, Om symbol, and typography will be strictly preserved.
 */

export const SITE_CONFIG: SiteSettings = {
  id: "default",
  brandName: CONTACT_CONFIG.brandName,
  tagline: "Where Royal Hospitality Meets Timeless Celebrations.",
  address: CONTACT_CONFIG.address,
  landmark: CONTACT_CONFIG.landmark,
  city: CONTACT_CONFIG.city,
  state: CONTACT_CONFIG.state,
  country: CONTACT_CONFIG.country,
  phonePrimary: CONTACT_CONFIG.phones[0].display,
  phoneSecondary: CONTACT_CONFIG.phones[1].display,
  phoneTertiary: CONTACT_CONFIG.phones[2].display,
  whatsappNumber: CONTACT_CONFIG.phones[0].whatsapp,
  email: CONTACT_CONFIG.email,
  mapsLinkUrl: CONTACT_CONFIG.googleMapsUrl,

  // Official Logo Path (leave null to render the built-in Om + VIRAAT crest)
  customLogoUrl: null,

  // Hero Section
  heroHeadline: "Where Royal Hospitality Meets Timeless Celebrations.",
  heroSubheadline:
    "Experience exceptional stays, unforgettable celebrations, and luxurious moments at VIRAAT HOTEL & RESTAURANT.",
  heroImageUrl: "/images/hero-palace.jpg",
  heroImageIsPlaceholder: true,

  // About Section
  aboutHeadline: "A Sanctuary of Royal Warmth on GT Road, Fatehpur",
  aboutDescription:
    "Located at GT Road, Chitaura, near the Medical College in Fatehpur, Uttar Pradesh, VIRAAT HOTEL & RESTAURANT brings together gracious Indian hospitality, serene resort leisure, comfortable stays, and distinguished spaces for weddings, engagements, and private celebrations. Connect directly with our hospitality desk via WhatsApp or phone for tailored assistance.",
  aboutVision:
    "To offer families, travellers, and celebration hosts in Fatehpur a distinguished setting defined by attentiveness, elegance, comfort, and seamless hospitality.",

  // Resort Experience Section
  resortHeadline: "Unhurried Moments Amid Serene Grounds",
  resortDescription:
    "Designed for restful stays, refreshing swimming pool leisure, and joyful family gatherings, VIRAAT HOTEL & RESTAURANT welcomes guests with calm spaces and warm service. Only confirmed property details should be listed below — edit this array freely as new facilities are verified.",
  resortHighlights: [
    "Convenient GT Road, Chitaura access near Medical College, Fatehpur",
    "Curated accommodation categories for travellers, couples, and families",
    "Dedicated swimming pool enquiry and session experience",
    "Versatile celebration settings for weddings, engagements, and family functions",
    "Weekend, birthday, private, and group celebration hosting",
    "Direct personal booking guidance via WhatsApp and phone across three desks",
  ],

  // Swimming Pool Section
  poolOverview:
    "Unwind with refreshing swimming pool sessions at VIRAAT HOTEL & RESTAURANT. Official pool timings, guest capacities, poolside facilities, and seasonal package rates are confirmed directly by our hospitality desk via WhatsApp.",
  poolFacilities: [
    "Dedicated morning, afternoon, and evening enquiry sessions",
    "Individual, family, and private group celebration pool requests",
    "Direct poolside guidance and facility confirmation via WhatsApp",
  ],
  poolPolicies: [
    "Online pool requests are enquiries only — reservations are confirmed manually by VIRAAT via WhatsApp or phone.",
    "Official slot timings, swimwear guidelines, and applicable entry charges are shared at confirmation.",
    "Children must be accompanied and supervised by an adult at all times.",
    "Please share your temporary enquiry reference ID when arriving after confirmation.",
  ],
  poolGuidelines: [
    "Follow all posted safety instructions and staff guidance around the pool deck.",
    "Shower before entering the swimming pool area.",
    "Glassware and hazardous items are not permitted near the pool.",
    "Management reserves the right to reschedule sessions during adverse weather or maintenance.",
  ],

  // Optional Social Media Links (displayed in footer ONLY when provided)
  socialInstagram: null,
  socialFacebook: null,
  socialYoutube: null,
};
