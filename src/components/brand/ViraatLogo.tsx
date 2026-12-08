"use client";

import React, { useState } from "react";
import { normalizeImagePath } from "@/lib/images";
import { cn } from "@/lib/utils";

interface ViraatLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg" | "hero";
  customLogoUrl?: string | null;
  className?: string;
  showSubtitle?: boolean;
}

/**
 * Strictly preserves the VIRAAT HOTEL & RESTAURANT brand lockup:
 * Sacred Om symbol positioned symmetrically above the VIRAAT wordmark and
 * HOTEL & RESTAURANT tagline. When an official raster/SVG logo file path is
 * configured via `customLogoUrl`, it renders uncropped with intact aspect ratio.
 */
export function ViraatLogo({
  variant = "light",
  size = "md",
  customLogoUrl,
  className,
  showSubtitle = true,
}: ViraatLogoProps) {
  const normalizedLogo = normalizeImagePath(customLogoUrl);
  const [failedLogo, setFailedLogo] = useState<string | null>(null);

  if (normalizedLogo && failedLogo !== normalizedLogo) {
    const heightMap = {
      sm: "h-10",
      md: "h-12",
      lg: "h-16",
      hero: "h-24",
    };
    return (
      <div className={cn("inline-flex items-center select-none", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={normalizedLogo}
          alt="VIRAAT HOTEL & RESTAURANT Official Logo"
          loading="eager"
          decoding="async"
          onError={() => setFailedLogo(normalizedLogo)}
          className={cn(heightMap[size], "w-auto object-contain")}
        />
      </div>
    );
  }

  const omColor = variant === "light" ? "text-[#D9BD82]" : "text-[#4A0E1C]";
  const wordColor = variant === "light" ? "text-[#FAF6F0]" : "text-[#2A0810]";
  const subColor =
    variant === "light" ? "text-[#C8A96A]/90" : "text-[#6E5327]";
  const ruleColor =
    variant === "light" ? "bg-[#C8A96A]/45" : "bg-[#4A0E1C]/25";

  const sizing = {
    sm: {
      om: "text-[16px] leading-none",
      word: "text-[18px] tracking-[0.26em] leading-none",
      sub: "text-[7px] tracking-[0.34em] mt-1",
      gap: "gap-0.5",
      rule: "w-3",
    },
    md: {
      om: "text-[20px] leading-none",
      word: "text-[22px] tracking-[0.28em] leading-none",
      sub: "text-[8px] tracking-[0.36em] mt-1.5",
      gap: "gap-0.5",
      rule: "w-4",
    },
    lg: {
      om: "text-[28px] leading-none",
      word: "text-[32px] tracking-[0.28em] leading-none",
      sub: "text-[9.5px] tracking-[0.38em] mt-2",
      gap: "gap-1",
      rule: "w-6",
    },
    hero: {
      om: "text-[38px] md:text-[44px] leading-none",
      word: "text-[36px] md:text-[46px] tracking-[0.32em] leading-none",
      sub: "text-[10px] md:text-[11px] tracking-[0.44em] mt-2.5",
      gap: "gap-1.5",
      rule: "w-8",
    },
  }[size];

  return (
    <div
      className={cn(
        "inline-flex flex-col items-center text-center select-none shrink-0",
        sizing.gap,
        className
      )}
      aria-label="VIRAAT HOTEL & RESTAURANT"
    >
      {/* Original Om symbol positioned directly above the VIRAAT wordmark */}
      <span
        className={cn(
          "font-serif font-normal inline-block mb-0.5",
          omColor,
          sizing.om
        )}
        aria-hidden="true"
      >
        ॐ
      </span>

      {/* VIRAAT Wordmark */}
      <span
        className={cn(
          "font-serif font-semibold uppercase pl-[0.28em]",
          wordColor,
          sizing.word
        )}
      >
        VIRAAT
      </span>

      {/* Subtitle with balanced hairline rules */}
      {showSubtitle && (
        <span
          className={cn(
            "inline-flex items-center gap-2 font-sans font-medium uppercase whitespace-nowrap",
            subColor,
            sizing.sub
          )}
        >
          <span className={cn("h-px", ruleColor, sizing.rule)} />
          <span>HOTEL &amp; RESTAURANT</span>
          <span className={cn("h-px", ruleColor, sizing.rule)} />
        </span>
      )}
    </div>
  );
}
