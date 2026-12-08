import type { GalleryItem } from "@/lib/types";

/**
 * ============================================================================
 * VIRAAT HOTEL & RESTAURANT — EDITABLE PHOTO & VIDEO GALLERY CONFIG
 * ============================================================================
 * Replace placeholder images with real photographs placed in `public/images/`
 * and set `isPlaceholderVisual: false`.
 *
 * To add a video item, append an entry with `mediaType: "video"` and set
 * `mediaUrl` to a local MP4 path (e.g. `/videos/tour.mp4`) or a YouTube/Vimeo link.
 */

export const GALLERY_CONFIG: GalleryItem[] = [
  {
    id: 1,
    title: "Grand Twilight Facade",
    caption:
      "Illustrative architectural visual — replaceable with actual VIRAAT exterior photograph.",
    category: "exterior",
    mediaType: "image",
    mediaUrl: "/images/hero-palace.jpg",
    thumbnailUrl: "/images/hero-palace.jpg",
    altText: "Illustrative royal Indian luxury hotel exterior at twilight",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: 2,
    title: "Royal Executive Suite Concept",
    caption:
      "Illustrative hospitality interior — replaceable with real VIRAAT suite photography.",
    category: "rooms",
    mediaType: "image",
    mediaUrl: "/images/suite-royal.jpg",
    thumbnailUrl: "/images/suite-royal.jpg",
    altText:
      "Illustrative luxury royal suite interior with burgundy and warm ivory palette",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: 3,
    title: "Deluxe Room Concept",
    caption:
      "Illustrative hospitality interior — replaceable with actual VIRAAT room photo.",
    category: "rooms",
    mediaType: "image",
    mediaUrl: "/images/suite-deluxe.jpg",
    thumbnailUrl: "/images/suite-deluxe.jpg",
    altText:
      "Illustrative deluxe hotel room with cream paneling and warm brass lighting",
    isPlaceholderVisual: true,
    isFeatured: false,
    sortOrder: 3,
  },
  {
    id: 4,
    title: "Family Grand Suite Concept",
    caption:
      "Illustrative spacious suite lounge — replaceable with verified property photo.",
    category: "rooms",
    mediaType: "image",
    mediaUrl: "/images/suite-family.jpg",
    thumbnailUrl: "/images/suite-family.jpg",
    altText: "Illustrative family suite interior overlooking lush garden",
    isPlaceholderVisual: true,
    isFeatured: false,
    sortOrder: 4,
  },
  {
    id: 5,
    title: "Golden Hour Swimming Pool",
    caption:
      "Illustrative resort swimming pool visual — replaceable with real VIRAAT pool photograph.",
    category: "pool",
    mediaType: "image",
    mediaUrl: "/images/pool-resort.jpg",
    thumbnailUrl: "/images/pool-resort.jpg",
    altText: "Illustrative luxury resort swimming pool at golden hour",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 5,
  },
  {
    id: 6,
    title: "Serene Resort Gardens",
    caption:
      "Illustrative courtyard lawn & pavilion — replaceable with actual resort area photography.",
    category: "resort",
    mediaType: "image",
    mediaUrl: "/images/resort-grounds.jpg",
    thumbnailUrl: "/images/resort-grounds.jpg",
    altText: "Illustrative manicured resort garden courtyard at sunset",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 6,
  },
  {
    id: 7,
    title: "Royal Wedding Mandap",
    caption:
      "Illustrative outdoor wedding setup — replaceable with real VIRAAT wedding photographs.",
    category: "weddings",
    mediaType: "image",
    mediaUrl: "/images/wedding-lawn.jpg",
    thumbnailUrl: "/images/wedding-lawn.jpg",
    altText: "Illustrative outdoor royal Indian wedding lawn illuminated at dusk",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 7,
  },
  {
    id: 8,
    title: "Grand Engagement Banquet",
    caption:
      "Illustrative banquet styling — replaceable with actual engagement hall photography.",
    category: "engagement",
    mediaType: "image",
    mediaUrl: "/images/banquet-hall.jpg",
    thumbnailUrl: "/images/banquet-hall.jpg",
    altText: "Illustrative luxury banquet hall prepared for engagement ceremony",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 8,
  },
  {
    id: 9,
    title: "Birthday & Evening Lounge",
    caption:
      "Illustrative party lounge setup — replaceable with actual birthday celebration photos.",
    category: "birthday",
    mediaType: "image",
    mediaUrl: "/images/celebration-party.jpg",
    thumbnailUrl: "/images/celebration-party.jpg",
    altText:
      "Illustrative evening birthday celebration lounge with warm string lighting",
    isPlaceholderVisual: true,
    isFeatured: false,
    sortOrder: 9,
  },
  {
    id: 10,
    title: "Reception & Events Atrium",
    caption:
      "Illustrative hospitality atrium — replaceable with verified VIRAAT event photography.",
    category: "celebrations",
    mediaType: "image",
    mediaUrl: "/images/dining-ambiance.jpg",
    thumbnailUrl: "/images/dining-ambiance.jpg",
    altText: "Illustrative luxury hotel lobby atrium with brass jali screen",
    isPlaceholderVisual: true,
    isFeatured: false,
    sortOrder: 10,
  },
];
