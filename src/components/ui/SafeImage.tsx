"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_FALLBACK_IMAGE_PATH,
  loadEmbeddedImageDataUrl,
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

interface ImageAttemptState {
  key: string;
  index: number;
  embeddedSrc: string | null;
}

/**
 * Production-resilient image component preserving exact layouts & aspect ratios:
 * - Primary `src` is a standard Next.js public asset URL (`/images/*`) so normal
 *   page loads carry zero base64 overhead.
 * - If a `/images/*.jpg` file fails to load (e.g. missing binary asset on a
 *   static host or transient mobile network drop), dynamically code-splits and
 *   loads THAT EXACT original photograph via `loadEmbeddedImageDataUrl()` first,
 *   before stepping to `fallbackSrc`, `/images/hero-palace.jpg`, or the royal crest.
 * - Attaches verified intrinsic `width` and `height` to prevent CLS.
 * - Never falsely flags deferred `loading="lazy"` images as failed before download.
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
  const mountedRef = useRef(true);
  const inFlightKeyRef = useRef<string | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const resolved = useMemo(
    () => resolveImageAsset(src, fallbackSrc),
    [src, fallbackSrc]
  );

  const sourceKey = `${src ?? ""}::${fallbackSrc}`;
  const [attempt, setAttempt] = useState<ImageAttemptState>({
    key: sourceKey,
    index: 0,
    embeddedSrc: null,
  });

  // Reset synchronously when caller switches `src` (e.g. room gallery / lightbox)
  const activeIndex = attempt.key === sourceKey ? attempt.index : 0;
  const activeEmbedded = attempt.key === sourceKey ? attempt.embeddedSrc : null;
  const candidateUrl = resolved.candidates[activeIndex] ?? "";
  const currentSrc = activeEmbedded ?? candidateUrl;
  const effectiveLoading: "eager" | "lazy" = priority
    ? "eager"
    : loading ?? (activeIndex > 0 || activeEmbedded ? "eager" : "lazy");

  const handleFailure = useCallback(() => {
    if (!candidateUrl) return;

    // If an embedded data URL itself failed, step to the next candidate
    if (activeEmbedded) {
      setAttempt({ key: sourceKey, index: activeIndex + 1, embeddedSrc: null });
      return;
    }

    const token = `${sourceKey}#${activeIndex}`;
    if (inFlightKeyRef.current === token) return;
    inFlightKeyRef.current = token;

    void loadEmbeddedImageDataUrl(candidateUrl).then((dataUrl) => {
      if (inFlightKeyRef.current === token) {
        inFlightKeyRef.current = null;
      }
      if (!mountedRef.current) return;

      setAttempt((prev) => {
        const curIndex = prev.key === sourceKey ? prev.index : 0;
        const curEmbedded = prev.key === sourceKey ? prev.embeddedSrc : null;
        if (curIndex !== activeIndex || curEmbedded !== null) return prev;
        if (dataUrl) {
          return { key: sourceKey, index: activeIndex, embeddedSrc: dataUrl };
        }
        return { key: sourceKey, index: activeIndex + 1, embeddedSrc: null };
      });
    });
  }, [activeEmbedded, activeIndex, candidateUrl, sourceKey]);

  // Catch eager images that already 404'd BEFORE React finished hydrating
  useEffect(() => {
    if (effectiveLoading === "lazy" || !currentSrc || activeEmbedded) return;
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.currentSrc && img.naturalWidth === 0) {
      const frame = requestAnimationFrame(() => {
        handleFailure();
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [activeEmbedded, currentSrc, effectiveLoading, handleFailure]);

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
      onError={handleFailure}
      className={className}
      {...rest}
    />
  );
}

export default SafeImage;
