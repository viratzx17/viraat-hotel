"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { VisualCaptionBadge } from "@/components/motion/MotionPrimitives";
import { SafeImage } from "@/components/ui/SafeImage";

interface RoomGalleryViewerProps {
  images: string[];
  roomName: string;
  isPlaceholderVisual?: boolean;
}

export function RoomGalleryViewer({
  images,
  roomName,
  isPlaceholderVisual = true,
}: RoomGalleryViewerProps) {
  const safeImages = images.length > 0 ? images : ["/images/suite-deluxe.jpg"];
  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goPrev = () =>
    setActive((p) => (p - 1 + safeImages.length) % safeImages.length);
  const goNext = () => setActive((p) => (p + 1) % safeImages.length);

  return (
    <div className="space-y-3">
      <div
        className="relative aspect-[16/10] overflow-hidden border border-[#C8A96A]/35 bg-[#120407]"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || safeImages.length <= 1) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 40) {
            if (delta > 0) goPrev();
            else goNext();
          }
        }}
      >
        <SafeImage
          src={safeImages[active]}
          alt={`${roomName} view ${active + 1}`}
          fallbackSrc="/images/suite-deluxe.jpg"
          priority={active === 0}
          className="h-full w-full object-cover transition-opacity duration-300"
        />
        {isPlaceholderVisual && (
          <div className="pointer-events-none absolute bottom-3 left-3 z-10">
            <VisualCaptionBadge show />
          </div>
        )}
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous room photo"
              onClick={goPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center border border-white/35 bg-[#120407]/75 text-white hover:bg-[#2A0810] active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next room photo"
              onClick={goNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center border border-white/35 bg-[#120407]/75 text-white hover:bg-[#2A0810] active:scale-95 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="pointer-events-none absolute bottom-3 right-3 z-10 bg-[#120407]/75 px-2.5 py-0.5 text-[10px] font-medium tracking-widest text-[#FAF6F0]/90">
              {active + 1} / {safeImages.length}
            </div>
          </>
        )}
      </div>

      {safeImages.length > 1 && (
        <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
          {safeImages.map((src, i) => (
            <button
              key={src + i}
              type="button"
              aria-label={`View photo ${i + 1} of ${roomName}`}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`relative h-20 w-28 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                active === i
                  ? "border-[#C8A96A] ring-1 ring-[#C8A96A]"
                  : "border-[#2A0810]/15 opacity-70 hover:opacity-100"
              }`}
            >
              <SafeImage
                src={src}
                alt={`${roomName} thumbnail ${i + 1}`}
                fallbackSrc="/images/suite-deluxe.jpg"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
