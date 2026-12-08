"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_FALLBACK_IMAGE_PATH,
  resolveImageAsset,
} from "@/lib/images";
import { cn } from "@/lib/utils";

export interface SafeImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "onError"> {
  src?: string | null;
  alt: string;
  fallbackSrc?: string;
  priority?: boolean;
}

/**
 * Production-resilient image component preserving exact layouts & aspect ratios:
 * - Resolves local images through the static asset registry (`/_next/static/media/*`)
 *   with automatic fallback to `/images/*`, then `fallbackSrc`, then a subtle
 *   royal burgundy VIRAAT crest backdrop — never a broken image icon.
 * - Attaches intrinsic `width` and `height` automatically to eliminate CLS.
 * - NEVER misclassifies deferred `loading="lazy"` images as failed during hydration
 *   (fixes Safari/WebKit & slow-mobile blank fallback boxes).
 * - Deterministic initial SSR & client render prevents hydration mismatches.
 */
export function SafeImage({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK_IMAGE_PATH,
  priority = false,
  className,
  loading,
  decoding = "async",
  fetchPriority,
  width,
  height,
  ...rest
}: SafeImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const resolved = useMemo(
    () => resolveImageAsset(src, fallbackSrc),
    [src, fallbackSrc]
  );

  const sourceKey = `${src ?? ""}::${fallbackSrc}`;
  const [attempt, setAttempt] = useState<{ key: string; index: number }>({
    key: sourceKey,
    index: 0,
  });

  // Reset synchronously when caller switches `src` (e.g. room gallery / lightbox)
  const activeIndex = attempt.key === sourceKey ? attempt.index : 0;
  const currentSrc = resolved.candidates[activeIndex] ?? "";
  const effectiveLoading: "eager" | "lazy" = priority
    ? "eager"
    : loading ?? (activeIndex > 0 ? "eager" : "lazy");

  const advanceCandidate = () => {
    setAttempt((prev) => {
      const base = prev.key === sourceKey ? prev.index : 0;
      return { key: sourceKey, index: base + 1 };
    });
  };

  // Only check pre-hydration failure for EAGER images that actually attempted a fetch
  // (never for `loading="lazy"`, because WebKit/Safari reports complete=true & naturalWidth=0
  // on below-the-fold lazy images before the browser ever downloads them).
  useEffect(() => {
    if (effectiveLoading === "lazy" || !currentSrc) return;
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.currentSrc && img.naturalWidth === 0) {
      const frame = requestAnimationFrame(() => {
        setAttempt((prev) => {
          const base = prev.key === sourceKey ? prev.index : 0;
          if (base !== activeIndex) return prev;
          return { key: sourceKey, index: base + 1 };
        });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [activeIndex, currentSrc, effectiveLoading, sourceKey]);

  if (!currentSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center bg-[radial-gradient(circle_at_center,#4A0E1C_0%,#1C050B_68%,#120407_100%)] text-[#C8A96A]/55 select-none",
          className
        )}
      >
        <div className="flex flex-col items-center gap-1 text-center px-4">
          <span
            className="font-serif text-2xl leading-none"
            aria-hidden="true"
          >
            ॐ
          </span>
          <span className="font-serif text-xs uppercase tracking-[0.28em]">
            VIRAAT
          </span>
        </div>
      </div>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      ref={imgRef}
      src={currentSrc}
      alt={alt}
      width={width ?? resolved.width}
      height={height ?? resolved.height}
      loading={effectiveLoading}
      decoding={decoding}
      fetchPriority={fetchPriority ?? (priority ? "high" : undefined)}
      onError={advanceCandidate}
      className={className}
      {...rest}
    />
  );
}

export default SafeImage;
