"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { VisualCaptionBadge } from "@/components/motion/MotionPrimitives";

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

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] overflow-hidden border border-[#C8A96A]/35 bg-[#120407]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={safeImages[active]}
          alt={`${roomName} view ${active + 1}`}
          className="h-full w-full object-cover transition-all duration-500"
        />
        {isPlaceholderVisual && (
          <div className="absolute bottom-3 left-3">
            <VisualCaptionBadge show />
          </div>
        )}
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous room photo"
              onClick={() =>
                setActive((p) => (p - 1 + safeImages.length) % safeImages.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-white/30 bg-[#120407]/60 text-white hover:bg-[#2A0810] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next room photo"
              onClick={() => setActive((p) => (p + 1) % safeImages.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-white/30 bg-[#120407]/60 text-white hover:bg-[#2A0810] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {safeImages.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {safeImages.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setActive(i)}
              className={`relative h-20 w-28 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                active === i
                  ? "border-[#C8A96A] ring-1 ring-[#C8A96A]"
                  : "border-[#2A0810]/15 opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${roomName} thumbnail ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
