import type { StaticImageData } from "next/image";

import banquetHallImg from "../../public/images/banquet-hall.jpg";
import celebrationPartyImg from "../../public/images/celebration-party.jpg";
import diningAmbianceImg from "../../public/images/dining-ambiance.jpg";
import heroPalaceImg from "../../public/images/hero-palace.jpg";
import poolResortImg from "../../public/images/pool-resort.jpg";
import resortGroundsImg from "../../public/images/resort-grounds.jpg";
import suiteDeluxeImg from "../../public/images/suite-deluxe.jpg";
import suiteFamilyImg from "../../public/images/suite-family.jpg";
import suiteRoyalImg from "../../public/images/suite-royal.jpg";
import weddingLawnImg from "../../public/images/wedding-lawn.jpg";

/**
 * ============================================================================
 * BUNDLED STATIC IMAGE REGISTRY (VERCEL PRODUCTION-SAFE)
 * ============================================================================
 * Imports every local file from `public/images/` as a static ES module so:
 * 1. Next.js / Turbopack verifies at build time that all 10 files exist with
 *    exact case-sensitive names on Linux/Vercel.
 * 2. Assets are content-hashed under `/_next/static/media/*` for guaranteed
 *    CDN delivery, instant cache-busting when replaced, and basePath safety.
 * 3. Exact intrinsic `width` and `height` prevent Cumulative Layout Shift.
 * 4. Original files remain under `public/images/*.jpg` as direct public URLs
 *    for OpenGraph tags and automatic secondary fallback.
 */
const BUNDLED_IMAGES: Record<
  string,
  { asset: StaticImageData; publicPath: string }
> = {
  "/images/banquet-hall.jpg": {
    asset: banquetHallImg,
    publicPath: "/images/banquet-hall.jpg",
  },
  "/images/celebration-party.jpg": {
    asset: celebrationPartyImg,
    publicPath: "/images/celebration-party.jpg",
  },
  "/images/dining-ambiance.jpg": {
    asset: diningAmbianceImg,
    publicPath: "/images/dining-ambiance.jpg",
  },
  "/images/hero-palace.jpg": {
    asset: heroPalaceImg,
    publicPath: "/images/hero-palace.jpg",
  },
  "/images/pool-resort.jpg": {
    asset: poolResortImg,
    publicPath: "/images/pool-resort.jpg",
  },
  "/images/resort-grounds.jpg": {
    asset: resortGroundsImg,
    publicPath: "/images/resort-grounds.jpg",
  },
  "/images/suite-deluxe.jpg": {
    asset: suiteDeluxeImg,
    publicPath: "/images/suite-deluxe.jpg",
  },
  "/images/suite-family.jpg": {
    asset: suiteFamilyImg,
    publicPath: "/images/suite-family.jpg",
  },
  "/images/suite-royal.jpg": {
    asset: suiteRoyalImg,
    publicPath: "/images/suite-royal.jpg",
  },
  "/images/wedding-lawn.jpg": {
    asset: weddingLawnImg,
    publicPath: "/images/wedding-lawn.jpg",
  },
};

export const DEFAULT_FALLBACK_IMAGE_PATH = "/images/hero-palace.jpg";

/**
 * Normalizes common misconfigured local asset paths into valid root-relative
 * URLs suitable for Vercel's case-sensitive Linux environment:
 * - `"public/images/foo.jpg"` -> `"/images/foo.jpg"`
 * - `"./images/foo.jpg"`      -> `"/images/foo.jpg"`
 * - `"images/foo.jpg"`        -> `"/images/foo.jpg"`
 * - Backslashes `\`           -> forward slashes `/`
 * - Preserves `https://`, `http://`, and `data:` URLs verbatim.
 */
export function normalizeImagePath(raw?: string | null): string {
  if (!raw || typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";

  if (
    /^https?:\/\//i.test(trimmed) ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("blob:")
  ) {
    return trimmed;
  }

  let cleaned = trimmed.replace(/\\/g, "/");
  cleaned = cleaned.replace(/^\.?\//, "");
  cleaned = cleaned.replace(/^public\//i, "");
  cleaned = `/${cleaned.replace(/^\/+/, "")}`;

  // Canonicalize case if the path matches one of our bundled lowercase images
  const lower = cleaned.toLowerCase();
  if (BUNDLED_IMAGES[lower]) {
    return BUNDLED_IMAGES[lower].publicPath;
  }

  return cleaned;
}

export interface ResolvedImageAsset {
  /** Ordered, deduplicated URLs to attempt (bundled CDN URL -> public path -> fallback). */
  candidates: string[];
  width?: number;
  height?: number;
}

/**
 * Returns a deterministic, SSR-safe ordered list of image URLs and intrinsic
 * dimensions for any local or remote image source.
 */
export function resolveImageAsset(
  src?: string | null,
  fallbackSrc: string = DEFAULT_FALLBACK_IMAGE_PATH
): ResolvedImageAsset {
  const candidates: string[] = [];
  let width: number | undefined;
  let height: number | undefined;

  const pushUnique = (url?: string) => {
    if (url && !candidates.includes(url)) {
      candidates.push(url);
    }
  };

  const addSource = (raw?: string | null, captureDimensions = false) => {
    const normalized = normalizeImagePath(raw);
    if (!normalized) return;

    const bundled = BUNDLED_IMAGES[normalized.toLowerCase()];
    if (bundled) {
      // Primary: content-hashed Next.js static media bundle URL
      pushUnique(bundled.asset.src);
      // Secondary retry: direct root-relative public/images/ URL
      pushUnique(bundled.publicPath);
      if (captureDimensions && width === undefined) {
        width = bundled.asset.width;
        height = bundled.asset.height;
      }
    } else {
      pushUnique(normalized);
    }
  };

  addSource(src, true);
  if (fallbackSrc) {
    addSource(fallbackSrc, width === undefined);
  }
  addSource(DEFAULT_FALLBACK_IMAGE_PATH, width === undefined);

  return { candidates, width, height };
}
