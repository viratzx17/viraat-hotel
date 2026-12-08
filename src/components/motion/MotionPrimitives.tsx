"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from "framer-motion";
import {
  DEFAULT_FALLBACK_IMAGE_PATH,
  loadEmbeddedImageDataUrl,
  resolveImageAsset,
} from "@/lib/images";
import { cn } from "@/lib/utils";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

/**
 * Scroll-triggered editorial reveal.
 * Uses `viewport={{ once: true, amount: "some" }}` so tall cards on short
 * mobile screens ALWAYS become visible as soon as any pixel enters the viewport
 * — never remaining stuck at `opacity: 0`.
 * Keeps identical DOM tag across SSR & client to avoid hydration mismatches.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  duration = 0.7,
}: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={
        reduced
          ? { duration: 0 }
          : { duration, delay: Math.min(delay, 0.28), ease: LUXURY_EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Refined 3D perspective card for BOTH desktop and mobile:
 * - Desktop (`pointerType === "mouse"`): spring-damped cursor perspective tilt.
 * - Mobile / Touch: gentle scroll-linked 3D perspective tilt via `useScroll`
 *   so 3D depth shines on phones WITHOUT using `onMouseEnter` hover state
 *   (which caused the iOS/Android double-tap-to-click bug) and WITHOUT
 *   `preserve-3d` hit-testing interference on child links & buttons.
 */
export function TiltCard3D({
  children,
  className,
  maxTilt = 4.2,
}: TiltCard3DProps) {
  const reduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const [mouseHovered, setMouseHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });

  // Subtle scroll-linked 3D tilt (adds fluid depth on touch devices & scrolling desktops)
  const scrollTilt = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [Math.min(maxTilt * 0.55, 2.2), 0, -Math.min(maxTilt * 0.55, 2.2)]
  );

  const rawRotateX = useTransform(
    [pointerY, scrollTilt],
    ([py, st]) => (py as number) * -2 * maxTilt + (mouseHovered ? 0 : (st as number))
  );

  const rotateX = useSpring(rawRotateX, {
    stiffness: 170,
    damping: 24,
    mass: 0.6,
  });
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-maxTilt, maxTilt]),
    {
      stiffness: 170,
      damping: 24,
      mass: 0.6,
    }
  );

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    setMouseHovered(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse" || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    setMouseHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div ref={wrapperRef} className="perspective-1200 h-full">
      <motion.div
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={reduced ? undefined : { rotateX, rotateY }}
        className={cn(
          "relative h-full transition-shadow duration-500",
          mouseHovered ? "shadow-[0_26px_60px_-20px_rgba(42,8,16,0.28)]" : "",
          className
        )}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxFrameProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  imgClassName?: string;
  /** Subtle pixel-like intensity (clamped safely to % so no edge gaps ever appear) */
  offset?: number;
  children?: React.ReactNode;
}

/**
 * Scroll-linked parallax frame using GPU-only `scale: 1.26` + percentage `y`
 * travel on an in-flow `block h-full w-full object-cover` image.
 * - Never collapses to 0px inside `aspect-*` / `min-h-*` containers on iOS Safari.
 * - Never reveals top/bottom edge gaps during fast scrolling (±4–8% within 13% bleed).
 * - Identical SSR & client className avoids hydration mismatches.
 * - Resolves verified public image paths and fallback chain via `resolveImageAsset`.
 */
export function ParallaxFrame({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK_IMAGE_PATH,
  className,
  imgClassName,
  offset = 32,
  children,
}: ParallaxFrameProps) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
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

  const sourceKey = `${src}::${fallbackSrc}`;
  const [attempt, setAttempt] = useState<{
    key: string;
    index: number;
    embeddedSrc: string | null;
  }>({
    key: sourceKey,
    index: 0,
    embeddedSrc: null,
  });

  const activeIndex = attempt.key === sourceKey ? attempt.index : 0;
  const activeEmbedded = attempt.key === sourceKey ? attempt.embeddedSrc : null;
  const candidateUrl = resolved.candidates[activeIndex] ?? "";
  const effectiveSrc = activeEmbedded ?? candidateUrl;

  const handleFailure = useCallback(() => {
    if (!candidateUrl) return;
    if (activeEmbedded) {
      setAttempt({ key: sourceKey, index: activeIndex + 1, embeddedSrc: null });
      return;
    }

    const token = `${sourceKey}#${activeIndex}`;
    if (inFlightKeyRef.current === token) return;
    inFlightKeyRef.current = token;

    void loadEmbeddedImageDataUrl(candidateUrl).then((dataUrl) => {
      if (inFlightKeyRef.current === token) inFlightKeyRef.current = null;
      if (!mountedRef.current) return;
      setAttempt((prev) => {
        const curIdx = prev.key === sourceKey ? prev.index : 0;
        const curEmb = prev.key === sourceKey ? prev.embeddedSrc : null;
        if (curIdx !== activeIndex || curEmb !== null) return prev;
        if (dataUrl) {
          return { key: sourceKey, index: activeIndex, embeddedSrc: dataUrl };
        }
        return { key: sourceKey, index: activeIndex + 1, embeddedSrc: null };
      });
    });
  }, [activeEmbedded, activeIndex, candidateUrl, sourceKey]);

  // Clamp travel safely within the 13% top/bottom bleed created by scale: 1.26
  const pct = Math.max(4, Math.min(8, Math.round((offset / 44) * 7)));

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${pct}%`, `${pct}%`]);

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden bg-[#160409]", className)}
    >
      {!effectiveSrc ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,#4A0E1C_0%,#120407_100%)] text-[#C8A96A]/55"
        >
          <span className="font-serif text-3xl" aria-hidden="true">
            ॐ
          </span>
        </div>
      ) : (
        <motion.img
          src={effectiveSrc}
          alt={alt}
          width={resolved.width}
          height={resolved.height}
          loading={activeIndex > 0 || activeEmbedded ? "eager" : "lazy"}
          decoding="async"
          onError={handleFailure}
          style={reduced ? undefined : { y, scale: 1.26 }}
          className={cn(
            "pointer-events-none select-none block h-full w-full object-cover will-change-transform",
            imgClassName
          )}
        />
      )}
      {children}
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  return (
    <div
      className={cn(
        align === "center"
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl text-left",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em]",
          isDark ? "text-[#C8A96A]" : "text-[#7A5E2A]"
        )}
      >
        <span className="h-px w-6 bg-[#C8A96A]/70 shrink-0" />
        <span>{eyebrow}</span>
        {align === "center" && (
          <span className="h-px w-6 bg-[#C8A96A]/70 shrink-0" />
        )}
      </div>
      <h2
        className={cn(
          "mt-4 font-serif text-3xl font-normal leading-[1.12] sm:text-4xl lg:text-[2.95rem]",
          isDark ? "text-[#FAF6F0]" : "text-[#2A0810]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-sm leading-relaxed sm:text-[15.5px]",
            isDark ? "text-[#FAF6F0]/75" : "text-[#5E5154]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/**
 * Tasteful metadata disclosure badge for illustrative imagery until replaced
 * with official VIRAAT property photographs in `public/images/`.
 */
export function VisualCaptionBadge({
  show = true,
  className,
}: {
  show?: boolean;
  className?: string;
}) {
  if (!show) return null;
  return (
    <span
      title="Illustrative hospitality visual preview."
      className={cn(
        "pointer-events-none select-none inline-flex items-center rounded-[2px] border border-[#FAF6F0]/20 bg-[#120407]/60 px-2 py-0.5 text-[9.5px] font-normal uppercase tracking-[0.14em] text-[#FAF6F0]/75 backdrop-blur-sm",
        className
      )}
    >
      Illustrative Visual
    </span>
  );
}
