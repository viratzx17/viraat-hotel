"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const DEFAULT_FALLBACK_SRC = "/images/hero-palace.jpg";

export interface SafeImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "onError"> {
  src?: string | null;
  alt: string;
  fallbackSrc?: string;
  priority?: boolean;
}

/**
 * Resilient client image component preserving existing layouts and aspect ratios.
 * - Supports all standard `<img>` props (`className`, `width`, `height`, `sizes`, etc.).
 * - Recovers from both runtime and pre-hydration load failures via `fallbackSrc`.
 * - Displays an understated VIRAAT royal burgundy crest backdrop if all sources fail.
 * - Deterministic initial render prevents SSR/client hydration mismatches.
 */
export function SafeImage({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK_SRC,
  priority = false,
  className,
  loading,
  decoding = "async",
  fetchPriority,
  ...rest
}: SafeImageProps) {
  const normalizedSrc = typeof src === "string" ? src.trim() : "";
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [state, setState] = useState<{
    source: string;
    currentSrc: string;
    stage: "primary" | "fallback" | "empty";
  }>({
    source: normalizedSrc,
    currentSrc: normalizedSrc || fallbackSrc,
    stage: normalizedSrc ? "primary" : fallbackSrc ? "fallback" : "empty",
  });

  // Reset synchronously if the caller passes a new `src` prop (e.g. gallery switch)
  const effective =
    state.source === normalizedSrc
      ? state
      : {
          source: normalizedSrc,
          currentSrc: normalizedSrc || fallbackSrc,
          stage: (normalizedSrc
            ? "primary"
            : fallbackSrc
            ? "fallback"
            : "empty") as "primary" | "fallback" | "empty",
        };

  const triggerFallback = () => {
    if (
      effective.stage === "primary" &&
      fallbackSrc &&
      fallbackSrc !== normalizedSrc
    ) {
      setState({
        source: normalizedSrc,
        currentSrc: fallbackSrc,
        stage: "fallback",
      });
    } else {
      setState({
        source: normalizedSrc,
        currentSrc: "",
        stage: "empty",
      });
    }
  };

  // Catch images that already failed before React finished hydrating on slow networks
  useEffect(() => {
    const img = imgRef.current;
    if (!img || effective.stage === "empty") return;
    if (img.complete && img.naturalWidth === 0) {
      const id = requestAnimationFrame(() => {
        if (
          effective.stage === "primary" &&
          fallbackSrc &&
          fallbackSrc !== normalizedSrc
        ) {
          setState({
            source: normalizedSrc,
            currentSrc: fallbackSrc,
            stage: "fallback",
          });
        } else {
          setState({
            source: normalizedSrc,
            currentSrc: "",
            stage: "empty",
          });
        }
      });
      return () => cancelAnimationFrame(id);
    }
  }, [effective.currentSrc, effective.stage, fallbackSrc, normalizedSrc]);

  if (effective.stage === "empty") {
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
      src={effective.currentSrc}
      alt={alt}
      loading={priority ? "eager" : loading ?? "lazy"}
      decoding={decoding}
      fetchPriority={fetchPriority ?? (priority ? "high" : undefined)}
      onError={triggerFallback}
      className={className}
      {...rest}
    />
  );
}

export default SafeImage;
