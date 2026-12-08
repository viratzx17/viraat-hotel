"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  Info,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import type { GalleryItem } from "@/lib/types";
import { GALLERY_CATEGORIES } from "@/lib/constants";
import { VisualCaptionBadge } from "@/components/motion/MotionPrimitives";

function toEmbedVideoUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (
      parsed.hostname.includes("youtube.com") &&
      parsed.searchParams.get("v")
    ) {
      return `https://www.youtube.com/embed/${parsed.searchParams.get("v")}`;
    }
    if (parsed.hostname === "youtu.be") {
      return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      if (id) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    return null;
  }
  return null;
}

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [mediaFilter, setMediaFilter] = useState<"all" | "image" | "video">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const catOk = activeCategory === "all" || item.category === activeCategory;
      const typeOk = mediaFilter === "all" || item.mediaType === mediaFilter;
      return catOk && typeOk;
    });
  }, [items, activeCategory, mediaFilter]);

  const hasPlaceholders = useMemo(
    () => items.some((i) => i.isPlaceholderVisual),
    [items]
  );

  const videoCount = useMemo(
    () => items.filter((i) => i.mediaType === "video").length,
    [items]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, filtered.length]);

  const activeItem =
    lightboxIndex !== null && filtered[lightboxIndex]
      ? filtered[lightboxIndex]
      : null;

  return (
    <div>
      {hasPlaceholders && (
        <div className="mb-8 flex items-start gap-3 border border-[#C8A96A]/45 bg-[#F2EBE0] p-4 text-xs leading-relaxed text-[#4A0E1C]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7E42]" />
          <span>
            <strong>Photography Notice:</strong> Items labeled{" "}
            <em>&ldquo;Illustrative Visual&rdquo;</em> are curated luxury
            hospitality placeholder concepts and are not represented as actual
            photographs of VIRAAT HOTEL &amp; RESTAURANT. Contact our desk on
            WhatsApp for current property photographs or to schedule a visit.
          </span>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-col gap-4 border-y border-[#2A0810]/12 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.value);
                  setLightboxIndex(null);
                }}
                className={`border px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  active
                    ? "border-[#2A0810] bg-[#2A0810] text-[#DFC896]"
                    : "border-[#2A0810]/15 bg-white text-[#2A0810] hover:border-[#C8A96A]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 self-start lg:self-auto">
          {[
            { id: "all" as const, label: "All", icon: null },
            { id: "image" as const, label: "Photos", icon: ImageIcon },
            { id: "video" as const, label: `Videos (${videoCount})`, icon: Film },
          ].map((m) => {
            const Icon = m.icon;
            const active = mediaFilter === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMediaFilter(m.id);
                  setLightboxIndex(null);
                }}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] cursor-pointer ${
                  active
                    ? "border-[#C8A96A] bg-[#C8A96A]/20 text-[#2A0810]"
                    : "border-[#2A0810]/12 text-[#5E5154] hover:text-[#2A0810]"
                }`}
              >
                {Icon && <Icon className="h-3 w-3" />}
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Masonry-Inspired Editorial Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 border border-[#2A0810]/12 bg-white px-6 py-16 text-center">
          <p className="font-serif text-2xl text-[#2A0810]">
            No {mediaFilter === "video" ? "videos" : "items"} uploaded in this
            category yet
          </p>
          <p className="mt-2 text-xs text-[#5E5154]">
            Please explore another category or reach out on WhatsApp for a direct
            walkthrough of VIRAAT HOTEL &amp; RESTAURANT.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setMediaFilter("all");
            }}
            className="mt-5 border border-[#2A0810]/25 px-5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#2A0810] cursor-pointer"
          >
            Show All Items
          </button>
        </div>
      ) : (
        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 space-y-5">
          {filtered.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden border border-[#2A0810]/12 bg-[#120407] text-left cursor-pointer"
            >
              <div
                className={
                  idx % 3 === 0
                    ? "aspect-[4/3]"
                    : idx % 3 === 1
                    ? "aspect-[4/5]"
                    : "aspect-[16/11]"
                }
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.thumbnailUrl || item.mediaUrl}
                  alt={item.altText}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#120407]/85 via-[#120407]/15 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />

              {item.isPlaceholderVisual && (
                <div className="absolute left-3 top-3">
                  <VisualCaptionBadge show />
                </div>
              )}

              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/25 bg-[#120407]/60 text-white opacity-0 transition-opacity group-hover:opacity-100">
                {item.mediaType === "video" ? (
                  <Play className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF6F0]">
                <span className="text-[9.5px] uppercase tracking-[0.24em] text-[#DFC896]">
                  {GALLERY_CATEGORIES.find((c) => c.value === item.category)
                    ?.label || item.category}
                  {item.mediaType === "video" ? " · Video" : ""}
                </span>
                <div className="font-serif text-xl leading-snug">
                  {item.title}
                </div>
                {item.caption && (
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-[#FAF6F0]/70">
                    {item.caption}
                  </p>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#0D0305]/96 p-4 sm:p-8 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 sm:right-8 sm:top-6 flex h-11 w-11 items-center justify-center border border-[#C8A96A]/40 text-[#FAF6F0] hover:bg-[#4A0E1C] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex - 1 + filtered.length) % filtered.length
                    );
                  }}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-[#C8A96A]/40 bg-[#120407]/70 text-[#FAF6F0] hover:bg-[#4A0E1C] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % filtered.length);
                  }}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-[#C8A96A]/40 bg-[#120407]/70 text-[#FAF6F0] hover:bg-[#4A0E1C] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[82vh] w-full max-w-5xl flex-col items-center"
            >
              {activeItem.mediaType === "video" ? (
                (() => {
                  const embed = toEmbedVideoUrl(activeItem.mediaUrl);
                  return embed ? (
                    <div className="aspect-video w-full border border-[#C8A96A]/35 bg-black">
                      <iframe
                        src={embed}
                        title={activeItem.title}
                        className="h-full w-full"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <video
                      src={activeItem.mediaUrl}
                      controls
                      className="max-h-[70vh] w-full border border-[#C8A96A]/35 bg-black"
                    />
                  );
                })()
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={activeItem.mediaUrl}
                  alt={activeItem.altText}
                  className="max-h-[70vh] w-auto max-w-full border border-[#C8A96A]/35 object-contain shadow-2xl"
                />
              )}

              <div className="mt-5 text-center text-[#FAF6F0] max-w-2xl">
                <div className="flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.24em] text-[#C8A96A]">
                  <span>{activeItem.category}</span>
                  <span>·</span>
                  <span>
                    {lightboxIndex + 1} / {filtered.length}
                  </span>
                  {activeItem.isPlaceholderVisual && (
                    <>
                      <span>·</span>
                      <span>Illustrative Visual</span>
                    </>
                  )}
                </div>
                <h3 className="mt-1 font-serif text-2xl">{activeItem.title}</h3>
                {activeItem.caption && (
                  <p className="mt-1 text-xs text-[#FAF6F0]/70">
                    {activeItem.caption}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
