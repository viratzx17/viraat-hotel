import { SITE_CONFIG } from "@/config/site";
import { ROOMS_CONFIG } from "@/config/rooms";
import { POOL_PACKAGES_CONFIG, POOL_SLOTS_CONFIG } from "@/config/pool";
import { EVENT_PACKAGES_CONFIG, PARTY_FORMATS_CONFIG } from "@/config/events";
import { GALLERY_CONFIG } from "@/config/gallery";
import type {
  EventPackage,
  GalleryItem,
  PartyFormatConfig,
  PoolPackage,
  PoolTimeSlot,
  Room,
  SiteSettings,
} from "./types";

/**
 * Pure synchronous static accessors reading from the editable frontend
 * config files under `src/config/`. ZERO database or backend dependencies.
 */

export function getSiteSettings(): SiteSettings {
  return SITE_CONFIG;
}

export function getActiveRooms(): Room[] {
  return ROOMS_CONFIG.filter((r) => r.isActive).sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
}

export function getRoomByIdOrSlug(idOrSlug: string): Room | null {
  const numericId = /^\d+$/.test(idOrSlug) ? Number(idOrSlug) : null;
  const match = numericId
    ? ROOMS_CONFIG.find((r) => r.id === numericId)
    : ROOMS_CONFIG.find((r) => r.slug === idOrSlug);
  return match ?? null;
}

export function getActivePoolData(): {
  slots: PoolTimeSlot[];
  packages: PoolPackage[];
} {
  return {
    slots: POOL_SLOTS_CONFIG.filter((s) => s.isActive).sort(
      (a, b) => a.sortOrder - b.sortOrder
    ),
    packages: POOL_PACKAGES_CONFIG.filter((p) => p.isActive).sort(
      (a, b) => a.sortOrder - b.sortOrder
    ),
  };
}

export function getActiveEventPackages(): EventPackage[] {
  return EVENT_PACKAGES_CONFIG.filter((p) => p.isActive).sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
}

export function getPartyFormats(): PartyFormatConfig[] {
  return PARTY_FORMATS_CONFIG;
}

export function getGalleryItems(category?: string): GalleryItem[] {
  const filtered =
    category && category !== "all"
      ? GALLERY_CONFIG.filter((item) => item.category === category)
      : GALLERY_CONFIG;
  return [...filtered].sort((a, b) => a.sortOrder - b.sortOrder);
}
