"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ViraatLogo } from "@/components/brand/ViraatLogo";

export function LuxuryIntroLoader({
  customLogoUrl,
}: {
  customLogoUrl?: string | null;
}) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return false;
      }
      const seen = sessionStorage.getItem("viraat_intro_seen");
      if (seen) return false;
      sessionStorage.setItem("viraat_intro_seen", "1");
      return true;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible || reduced) return;
    const timer = setTimeout(() => setVisible(false), 720);
    return () => clearTimeout(timer);
  }, [visible, reduced]);

  return (
    <AnimatePresence>
      {visible && !reduced && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#120407]"
          onClick={() => setVisible(false)}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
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
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="h-full w-full bg-[#C8A96A]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
