"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  duration = 0.78,
}: RevealProps) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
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
 * Refined CSS 3D perspective card with gentle spring tilt and champagne light sheen.
 */
export function TiltCard3D({
  children,
  className,
  maxTilt = 4.5,
}: TiltCard3DProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className="perspective-1200 h-full">
      <motion.div
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn(
          "relative h-full transition-shadow duration-500",
          hovered ? "shadow-[0_26px_60px_-20px_rgba(42,8,16,0.28)]" : "",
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
  className?: string;
  imgClassName?: string;
  offset?: number;
  children?: React.ReactNode;
}

export function ParallaxFrame({
  src,
  alt,
  className,
  imgClassName,
  offset = 44,
  children,
}: ParallaxFrameProps) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden", className)}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={reduced ? undefined : { y, scale: 1.12 }}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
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
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em]",
          isDark ? "text-[#C8A96A]" : "text-[#7A5E2A]"
        )}
      >
        <span className="h-px w-6 bg-[#C8A96A]/70" />
        <span>{eyebrow}</span>
        {align === "center" && <span className="h-px w-6 bg-[#C8A96A]/70" />}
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
        "pointer-events-none inline-flex items-center rounded-[2px] border border-[#FAF6F0]/20 bg-[#120407]/60 px-2 py-0.5 text-[9.5px] font-normal uppercase tracking-[0.14em] text-[#FAF6F0]/75 backdrop-blur-sm",
        className
      )}
    >
      Illustrative Visual
    </span>
  );
}
