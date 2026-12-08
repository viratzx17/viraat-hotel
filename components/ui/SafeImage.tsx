"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

const DEFAULT_FALLBACK_SRC = "/images/hero-palace.jpg";

export interface SafeImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "onError"> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  priority?: boolean;
}

/**
 * Resilient image component preserving exact visual styling and aspect ratio.
 * Gracefully falls back to a verified local image if a source fails to load
 * (e.g., intermittent mobile network or edited config URL), and renders an
 * understated royal burgundy crest backdrop if all sources fail — never a
 * broken browser image icon.
 */
export function SafeImage({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK_SRC,
  priority = false,
  className,
  loading,
  decoding = "async",
  ...rest
}: SafeImageProps) {
  const [state, setState] = useState<{
    source: string;
    currentSrc: string;
    stage: "primary" | "fallback" | "empty";
  }>({
    source: src,
    currentSrc: src || fallbackSrc,
    stage: src ? "primary" : "fallback",
  });

  // Reset synchronously if the caller passes a new `src` prop (e.g. gallery switch)
  const effective =
    state.source === src
      ? state
      : {
          source: src,
          currentSrc: src || fallbackSrc,
          stage: (src ? "primary" : "fallback") as "primary" | "fallback" | "empty",
        };

  const handleError = () => {
    if (effective.stage === "primary" && fallbackSrc && fallbackSrc !== src) {
      setState({
        source: src,
        currentSrc: fallbackSrc,
        stage: "fallback",
      });
    } else {
      setState({
        source: src,
        currentSrc: "",
        stage: "empty",
      });
    }
  };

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
          <span className="font-serif text-2xl leading-none" aria-hidden="true">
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
      src={effective.currentSrc}
      alt={alt}
      loading={priority ? "eager" : loading ?? "lazy"}
      decoding={decoding}
      fetchPriority={priority ? "high" : undefined}
      onError={handleError}
      className={className}
      {...rest}
    />
  );
}
