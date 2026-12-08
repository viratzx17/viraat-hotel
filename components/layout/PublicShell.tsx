"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { FloatingConcierge } from "./FloatingConcierge";
import { LuxuryIntroLoader } from "./LuxuryIntroLoader";
import type { SiteSettings } from "@/lib/types";

interface PublicShellProps {
  settings: SiteSettings | null;
  children: React.ReactNode;
}

/**
 * NOTE: Animates only `opacity` on `<main>` (no CSS `transform` / `y`),
 * because transforms on an ancestor break `position: sticky` on mobile and
 * desktop browsers for anchor strips and sticky booking summary panels.
 */
export function PublicShell({ settings, children }: PublicShellProps) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <>
      <LuxuryIntroLoader customLogoUrl={settings?.customLogoUrl} />
      <SiteHeader
        customLogoUrl={settings?.customLogoUrl}
        phonePrimary={settings?.phonePrimary}
      />
      <motion.main
        key={pathname}
        initial={reduced ? false : { opacity: 0.92 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen"
      >
        {children}
      </motion.main>
      <SiteFooter settings={settings} />
      <FloatingConcierge />
    </>
  );
}
