"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ViraatLogo } from "@/components/brand/ViraatLogo";

/**
 * Brief one-time-per-session royal brand crest reveal.
 * - Initializes `false` on both SSR and initial client hydration (zero mismatch).
 * - Immediately sets `pointer-events-none` as soon as dismiss starts so clicks
 *   and taps on the hero buttons underneath are NEVER blocked by the fade-out.
 */
export function LuxuryIntroLoader({
  customLogoUrl,
}: {
  customLogoUrl?: string | null;
}) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let showFrame = 0;
    let hideTimer: ReturnType<typeof setTimeout> | null = null;

    try {
      if (sessionStorage.getItem("viraat_intro_seen")) return;
      sessionStorage.setItem("viraat_intro_seen", "1");
      showFrame = requestAnimationFrame(() => {
        setVisible(true);
        hideTimer = setTimeout(() => setVisible(false), 620);
      });
    } catch {
      // sessionStorage blocked (private browsing) — skip overlay cleanly
    }

    return () => {
      if (showFrame) cancelAnimationFrame(showFrame);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && !reduced && (
        <motion.div
          key="viraat-intro-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            pointerEvents: "none",
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#120407] cursor-pointer"
          onClick={() => setVisible(false)}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none flex flex-col items-center"
          >
            <ViraatLogo
              variant="light"
              size="hero"
              customLogoUrl={customLogoUrl}
            />
            <div className="mt-6 h-px w-24 overflow-hidden bg-[#C8A96A]/20">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="h-full w-full bg-[#C8A96A]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
