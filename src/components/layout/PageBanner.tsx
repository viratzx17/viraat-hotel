import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { VisualCaptionBadge } from "@/components/motion/MotionPrimitives";
import { SafeImage } from "@/components/ui/SafeImage";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  imageAlt: string;
  isPlaceholderVisual?: boolean;
  breadcrumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
}

export function PageBanner({
  eyebrow,
  title,
  subtitle,
  imageUrl,
  imageAlt,
  isPlaceholderVisual = true,
  breadcrumbs,
  children,
}: PageBannerProps) {
  return (
    <section className="relative flex min-h-[44svh] sm:min-h-[50svh] items-end overflow-hidden bg-[#120407] pt-32 pb-14 sm:pb-20">
      {/* Background photograph with eager priority & graceful fallback */}
      <SafeImage
        src={imageUrl}
        alt={imageAlt}
        priority
        className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover opacity-55 scale-[1.03]"
      />
      {/* Layered royal dark gradient scrims for crisp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120407] via-[#2A0810]/60 to-[#120407]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#C8A96A]/30"
      />

      {isPlaceholderVisual && (
        <div className="pointer-events-none absolute top-[84px] right-4 sm:top-auto sm:bottom-4 sm:right-8 z-10">
          <VisualCaptionBadge show />
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-6 lg:px-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-[10.5px] uppercase tracking-[0.22em] text-[#FAF6F0]/60"
          >
            <Link href="/" className="hover:text-[#DFC896] transition-colors">
              Home
            </Link>
            {breadcrumbs.map((b, i) => (
              <React.Fragment key={i}>
                <ChevronRight className="h-3 w-3 text-[#C8A96A]/60 shrink-0" />
                {b.href ? (
                  <Link
                    href={b.href}
                    className="hover:text-[#DFC896] transition-colors"
                  >
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-[#DFC896]">{b.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#C8A96A]">
          <span className="h-px w-8 bg-[#C8A96A]/70 shrink-0" />
          <span>{eyebrow}</span>
        </div>

        <h1 className="mt-3 max-w-4xl font-serif text-[2.25rem] font-normal leading-[1.06] text-[#FAF6F0] sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF6F0]/78 sm:text-base">
            {subtitle}
          </p>
        )}

        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}
