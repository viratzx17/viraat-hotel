/**
 * ============================================================================
 * PUBLIC IMAGE ASSET REGISTRY (NEXT.JS / VERCEL PRODUCTION-SAFE)
 * ============================================================================
 * Primary delivery uses standard Next.js root-relative public URLs (`/images/*`)
 * so zero base64 payload is included in the initial JS bundle when `public/images/`
 * is served normally by the CDN.
 *
 * If any `/images/*.jpg` file fails to load over the network or is absent on a
 * static host, `loadEmbeddedImageDataUrl()` dynamically code-splits and loads
 * ONLY that exact original photograph from `src/lib/image-assets/*.ts`.
 */

export interface PublicImageEntry {
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

export const SITE_IMAGES = {
  banquetHall: "/images/banquet-hall.jpg",
  celebrationParty: "/images/celebration-party.jpg",
  diningAmbiance: "/images/dining-ambiance.jpg",
  heroPalace: "/images/hero-palace.jpg",
  poolResort: "/images/pool-resort.jpg",
  resortGrounds: "/images/resort-grounds.jpg",
  suiteDeluxe: "/images/suite-deluxe.jpg",
  suiteFamily: "/images/suite-family.jpg",
  suiteRoyal: "/images/suite-royal.jpg",
  weddingLawn: "/images/wedding-lawn.jpg",
} as const;

export const PUBLIC_IMAGES: Record<string, PublicImageEntry> = {
  "/images/banquet-hall.jpg": {
    src: SITE_IMAGES.banquetHall,
    width: 1280,
    height: 720,
  },
  "/images/celebration-party.jpg": {
    src: SITE_IMAGES.celebrationParty,
    width: 1280,
    height: 720,
  },
  "/images/dining-ambiance.jpg": {
    src: SITE_IMAGES.diningAmbiance,
    width: 1280,
    height: 720,
  },
  "/images/hero-palace.jpg": {
    src: SITE_IMAGES.heroPalace,
    width: 1280,
    height: 720,
  },
  "/images/pool-resort.jpg": {
    src: SITE_IMAGES.poolResort,
    width: 1280,
    height: 720,
  },
  "/images/resort-grounds.jpg": {
    src: SITE_IMAGES.resortGrounds,
    width: 1248,
    height: 832,
  },
  "/images/suite-deluxe.jpg": {
    src: SITE_IMAGES.suiteDeluxe,
    width: 1280,
    height: 720,
  },
  "/images/suite-family.jpg": {
    src: SITE_IMAGES.suiteFamily,
    width: 1280,
    height: 720,
  },
  "/images/suite-royal.jpg": {
    src: SITE_IMAGES.suiteRoyal,
    width: 1280,
    height: 720,
  },
  "/images/wedding-lawn.jpg": {
    src: SITE_IMAGES.weddingLawn,
    width: 1280,
    height: 720,
  },
};

export const DEFAULT_FALLBACK_IMAGE_PATH = SITE_IMAGES.heroPalace;

/**
 * Normalizes local asset paths into valid root-relative Next.js `public/` URLs
 * safe for Vercel's case-sensitive Linux environment:
 * - `"public/images/foo.jpg"`   -> `"/images/foo.jpg"`
 * - `"./images/foo.jpg"`        -> `"/images/foo.jpg"`
 * - `"images/foo.jpg"`          -> `"/images/foo.jpg"`
 * - `"/images/Hero-Palace.JPG"` -> `"/images/hero-palace.jpg"`
 * - Backslashes `\`             -> forward slashes `/`
 * - Preserves `https://`, `http://`, `data:`, and `blob:` URLs verbatim.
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
  cleaned = cleaned.replace(/^(\.\.\/)+/, "");
  cleaned = cleaned.replace(/^\.?\//, "");
  cleaned = cleaned.replace(/^public\//i, "");
  cleaned = `/${cleaned.replace(/^\/+/, "")}`;

  // Canonicalize case if the path matches a known file in `public/images/`
  const lower = cleaned.toLowerCase();
  if (PUBLIC_IMAGES[lower]) {
    return PUBLIC_IMAGES[lower].src;
  }

  return cleaned;
}

export interface ResolvedImageAsset {
  /** Ordered, deduplicated URLs to attempt (primary -> fallback -> default). */
  candidates: string[];
  width?: number;
  height?: number;
}

/**
 * Returns a deterministic, SSR-safe ordered list of public or remote image URLs
 * and verified intrinsic dimensions for any local or remote image source.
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

    const entry = PUBLIC_IMAGES[normalized.toLowerCase()];
    if (entry) {
      pushUnique(entry.src);
      if (captureDimensions && width === undefined) {
        width = entry.width;
        height = entry.height;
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

type AssetLoader = () => Promise<{ IMAGE_BASE64: string }>;

const EMBEDDED_ASSET_LOADERS: Record<string, AssetLoader> = {
  "/images/banquet-hall.jpg": () => import("./image-assets/banquet-hall"),
  "/images/celebration-party.jpg": () =>
    import("./image-assets/celebration-party"),
  "/images/dining-ambiance.jpg": () => import("./image-assets/dining-ambiance"),
  "/images/hero-palace.jpg": () => import("./image-assets/hero-palace"),
  "/images/pool-resort.jpg": () => import("./image-assets/pool-resort"),
  "/images/resort-grounds.jpg": () => import("./image-assets/resort-grounds"),
  "/images/suite-deluxe.jpg": () => import("./image-assets/suite-deluxe"),
  "/images/suite-family.jpg": () => import("./image-assets/suite-family"),
  "/images/suite-royal.jpg": () => import("./image-assets/suite-royal"),
  "/images/wedding-lawn.jpg": () => import("./image-assets/wedding-lawn"),
};

const embeddedDataUrlCache = new Map<string, string>();

/**
 * Lazy-loads the exact original photograph as a `data:image/jpeg;base64,...` URL
 * ONLY when a `/images/*.jpg` HTTP request fails (e.g. missing binary file or
 * transient network error). Code-split per image so normal page loads download
 * zero bytes of base64.
 */
export async function loadEmbeddedImageDataUrl(
  rawPath?: string | null
): Promise<string | null> {
  const normalized = normalizeImagePath(rawPath).toLowerCase();
  if (!normalized) return null;

  const cached = embeddedDataUrlCache.get(normalized);
  if (cached) return cached;

  const loader = EMBEDDED_ASSET_LOADERS[normalized];
  if (!loader) return null;

  try {
    const mod = await loader();
    if (!mod?.IMAGE_BASE64) return null;
    const dataUrl = `data:image/jpeg;base64,${mod.IMAGE_BASE64}`;
    embeddedDataUrlCache.set(normalized, dataUrl);
    return dataUrl;
  } catch {
    return null;
  }
}
