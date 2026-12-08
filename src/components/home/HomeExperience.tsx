"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  MapPin,
  MessageCircle,
  PartyPopper,
  Phone,
  Sparkles,
  Users,
  Waves,
  ExternalLink,
  Image as ImageIcon,
} from "lucide-react";
import type {
  EventPackage,
  GalleryItem,
  PoolTimeSlot,
  Room,
  SiteSettings,
} from "@/lib/types";
import { BRAND, GALLERY_CATEGORIES } from "@/lib/constants";
import {
  addDaysIso,
  buildWhatsappUrl,
  formatINR,
  getTodayIso,
} from "@/lib/utils";
import {
  ParallaxFrame,
  Reveal,
  SectionHeading,
  TiltCard3D,
  VisualCaptionBadge,
} from "@/components/motion/MotionPrimitives";
import { ViraatLogo } from "@/components/brand/ViraatLogo";
import { LocationDirectionsCard } from "@/components/layout/LocationDirectionsCard";
import { SafeImage } from "@/components/ui/SafeImage";
import { RoyalHeroFallback } from "@/components/three/RoyalHeroCanvas";
import { loadEmbeddedImageDataUrl, resolveImageAsset } from "@/lib/images";

const RoyalHeroCanvas = dynamic(
  () =>
    import("@/components/three/RoyalHeroCanvas").then(
      (mod) => mod.RoyalHeroCanvas
    ),
  {
    ssr: false,
    loading: () => <RoyalHeroFallback />,
  }
);

interface HomeExperienceProps {
  settings: SiteSettings;
  rooms: Room[];
  poolSlots: PoolTimeSlot[];
  eventPackages: EventPackage[];
  gallery: GalleryItem[];
}

type QuickTab = "room" | "pool" | "event";

export function HomeExperience({
  settings,
  rooms,
  poolSlots,
  eventPackages,
  gallery,
}: HomeExperienceProps) {
  const router = useRouter();
  const reduced = useReducedMotion();

  const today = getTodayIso();
  const [quickTab, setQuickTab] = useState<QuickTab>("room");
  const [checkIn, setCheckIn] = useState(addDaysIso(today, 1));
  const [checkOut, setCheckOut] = useState(addDaysIso(today, 2));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [poolDate, setPoolDate] = useState(addDaysIso(today, 1));
  const [poolGuests, setPoolGuests] = useState(2);
  const [eventCat, setEventCat] = useState("wedding");
  const [eventDate, setEventDate] = useState(addDaysIso(today, 14));
  const [eventGuests, setEventGuests] = useState(100);

  // GPU-only spring motion values — ZERO React re-renders on pointer move
  const rawHeroX = useMotionValue(0);
  const rawHeroY = useMotionValue(0);
  const heroX = useSpring(rawHeroX, { stiffness: 55, damping: 24 });
  const heroY = useSpring(rawHeroY, { stiffness: 55, damping: 24 });
  const heroImgRef = useRef<HTMLImageElement | null>(null);
  const heroMountedRef = useRef(true);
  const heroInFlightRef = useRef<number | null>(null);
  useEffect(() => {
    heroMountedRef.current = true;
    return () => {
      heroMountedRef.current = false;
    };
  }, []);

  const heroAsset = useMemo(
    () =>
      resolveImageAsset(
        settings.heroImageUrl || "/images/hero-palace.jpg",
        "/images/hero-palace.jpg"
      ),
    [settings.heroImageUrl]
  );
  const [heroAttempt, setHeroAttempt] = useState<{
    index: number;
    embeddedSrc: string | null;
  }>({ index: 0, embeddedSrc: null });

  const heroCandidateUrl = heroAsset.candidates[heroAttempt.index] ?? "";
  const currentHeroSrc = heroAttempt.embeddedSrc ?? heroCandidateUrl;

  const handleHeroImgError = useCallback(() => {
    if (!heroCandidateUrl) return;
    if (heroAttempt.embeddedSrc) {
      setHeroAttempt({ index: heroAttempt.index + 1, embeddedSrc: null });
      return;
    }
    const idx = heroAttempt.index;
    if (heroInFlightRef.current === idx) return;
    heroInFlightRef.current = idx;

    void loadEmbeddedImageDataUrl(heroCandidateUrl).then((dataUrl) => {
      if (heroInFlightRef.current === idx) heroInFlightRef.current = null;
      if (!heroMountedRef.current) return;
      setHeroAttempt((prev) => {
        if (prev.index !== idx || prev.embeddedSrc !== null) return prev;
        if (dataUrl) return { index: idx, embeddedSrc: dataUrl };
        return { index: idx + 1, embeddedSrc: null };
      });
    });
  }, [heroAttempt.embeddedSrc, heroAttempt.index, heroCandidateUrl]);

  // Recover immediately if the eager hero image already 404'd before hydration
  useEffect(() => {
    if (!currentHeroSrc || heroAttempt.embeddedSrc) return;
    const img = heroImgRef.current;
    if (!img) return;
    if (img.complete && img.currentSrc && img.naturalWidth === 0) {
      const frame = requestAnimationFrame(() => handleHeroImgError());
      return () => cancelAnimationFrame(frame);
    }
  }, [currentHeroSrc, handleHeroImgError, heroAttempt.embeddedSrc]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    rawHeroX.set((e.clientX / w - 0.5) * -18);
    rawHeroY.set((e.clientY / h - 0.5) * -12);
  };

  const handleHeroPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    rawHeroX.set(0);
    rawHeroY.set(0);
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickTab === "room") {
      const safeOut = checkOut > checkIn ? checkOut : addDaysIso(checkIn, 1);
      router.push(
        `/booking/room?checkIn=${checkIn}&checkOut=${safeOut}&adults=${adults}&children=${children}`
      );
    } else if (quickTab === "pool") {
      router.push(`/booking/pool?date=${poolDate}&guests=${poolGuests}`);
    } else {
      router.push(
        `/event-enquiry?category=${eventCat}&date=${eventDate}&guests=${eventGuests}`
      );
    }
  };

  const weddingTypes = eventPackages
    .filter((p) =>
      ["wedding", "engagement", "anniversary", "family_function", "special_event"].includes(
        p.category
      )
    )
    .slice(0, 4);

  const partyTypes = eventPackages.filter((p) =>
    ["weekend_party", "birthday", "private_party"].includes(p.category)
  );

  const featuredGallery = gallery.slice(0, 6);

  const phones = [
    settings.phonePrimary,
    settings.phoneSecondary,
    settings.phoneTertiary,
  ].filter(Boolean);

  return (
    <div className="bg-[#FAF6F0]">
      {/* 1. IMMERSIVE 3D FULL-SCREEN HERO */}
      <section
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#120407] px-5 sm:px-6 pt-28 sm:pt-32 pb-32 sm:pb-36 text-center"
      >
        {/* Architectural Background with GPU-only smooth camera depth parallax */}
        <motion.div
          style={reduced ? undefined : { x: heroX, y: heroY }}
          className="pointer-events-none absolute -inset-6 z-0"
        >
          {currentHeroSrc && (
            <motion.img
              ref={heroImgRef}
              src={currentHeroSrc}
              alt="VIRAAT HOTEL & RESTAURANT royal twilight architecture concept"
              width={heroAsset.width}
              height={heroAsset.height}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onError={handleHeroImgError}
              initial={reduced ? false : { scale: 1.07, opacity: 0.58 }}
              animate={{ scale: 1.03, opacity: 0.72 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 1.4, ease: [0.22, 1, 0.36, 1] }
              }
              className="block h-full w-full object-cover select-none"
            />
          )}
        </motion.div>

        {/* Atmospheric Royal Vignettes & Scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(42,8,16,0.28)_0%,rgba(18,4,7,0.82)_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#120407]/75 via-transparent to-[#120407]"
        />

        {/* Three.js WebGL 3D Depth Layer (Portrait & Mobile Optimized) */}
        <RoyalHeroCanvas />

        {/* Subtle illustrative photo indicator tucked cleanly above quick-booking bar */}
        <div className="pointer-events-none absolute bottom-14 right-5 z-10 hidden sm:block">
          <VisualCaptionBadge
            show={Boolean(settings.heroImageIsPlaceholder)}
          />
        </div>

        {/* Hero Typography & Crest */}
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
            }
            className="mb-5 sm:mb-6"
          >
            <ViraatLogo
              variant="light"
              size="md"
              customLogoUrl={settings.customLogoUrl}
            />
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }
            }
            className="inline-flex items-center justify-center gap-2.5 sm:gap-3 text-[9.5px] sm:text-[11px] font-medium uppercase tracking-[0.24em] sm:tracking-[0.34em] text-[#DFC896]"
          >
            <span className="h-px w-5 sm:w-8 bg-[#C8A96A]/70 shrink-0" />
            <span>GT Road · Chitaura · Fatehpur</span>
            <span className="h-px w-5 sm:w-8 bg-[#C8A96A]/70 shrink-0" />
          </motion.div>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }
            }
            className="mt-5 font-serif text-[2.15rem] font-normal leading-[1.06] tracking-[-0.015em] text-[#FAF6F0] min-[390px]:text-[2.55rem] sm:text-6xl lg:text-[4.75rem]"
          >
            {settings.heroHeadline}
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.85, delay: 0.4, ease: [0.22, 1, 0.36, 1] }
            }
            className="mt-5 sm:mt-6 max-w-2xl text-sm font-light leading-relaxed text-[#FAF6F0]/82 sm:text-base lg:text-[17px]"
          >
            {settings.heroSubheadline}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.78, delay: 0.52, ease: [0.22, 1, 0.36, 1] }
            }
            className="mt-8 sm:mt-10 flex w-full max-w-xs sm:max-w-none flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
          >
            <a
              href="#experience"
              className="btn-royal w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-[#C8A96A]/70 bg-[#120407]/45 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF6F0] backdrop-blur-sm hover:border-[#DFC896] hover:bg-[#4A0E1C]/65"
            >
              <span>Explore Our Experience</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#DFC896] shrink-0" />
            </a>
            <Link
              href="/booking/room"
              className="btn-royal w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-[#C8A96A] bg-[#C8A96A] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#180409] hover:bg-[#DFC896]"
            >
              <span>Book Your Stay</span>
            </Link>
          </motion.div>
        </div>

        {/* Elegant Scroll Indicator — positioned clearly above the -mt-10 quick-booking bar */}
        <motion.a
          href="#quick-booking"
          aria-label="Scroll to reservations"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduced ? { duration: 0 } : { delay: 0.85, duration: 0.7 }}
          className="absolute bottom-14 sm:bottom-16 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[9.5px] uppercase tracking-[0.34em] text-[#DFC896]/85 hover:text-[#FAF6F0] transition-colors"
        >
          <span>Scroll</span>
          <span className="relative h-7 w-px overflow-hidden bg-[#C8A96A]/25">
            <motion.span
              animate={reduced ? undefined : { y: ["-100%", "200%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-0 top-0 h-1/2 bg-[#DFC896]"
            />
          </span>
        </motion.a>
      </section>

      {/* 2. ARCHITECTURAL QUICK-BOOKING BAR */}
      <section
        id="quick-booking"
        className="scroll-mt-24 relative z-20 mx-auto -mt-10 max-w-[1240px] px-4 sm:px-6 lg:px-8"
      >
        <div className="border border-[#C8A96A]/35 bg-[#1C050B] shadow-[0_30px_70px_-20px_rgba(18,4,7,0.55)]">
          {/* Category Tabs — crisp 3-column row on all screen widths */}
          <div className="grid grid-cols-3 border-b border-[#C8A96A]/20">
            {[
              { id: "room" as const, label: "Room Stay", shortLabel: "Rooms", icon: BedDouble },
              { id: "pool" as const, label: "Swimming Pool", shortLabel: "Pool", icon: Waves },
              { id: "event" as const, label: "Weddings & Events", shortLabel: "Events", icon: Sparkles },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = quickTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setQuickTab(tab.id)}
                  className={`flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-3.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.2em] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#2A0810] text-[#DFC896] border-b-2 border-[#C8A96A]"
                      : "text-[#FAF6F0]/65 hover:text-[#FAF6F0] hover:bg-[#2A0810]/40"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleQuickSubmit}
            className="grid grid-cols-1 gap-4 p-4 sm:p-6 md:grid-cols-12 md:items-end"
          >
            {quickTab === "room" && (
              <>
                <div className="md:col-span-3 min-w-0">
                  <label className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]">
                    Check-In
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCheckIn(val);
                      if (val && val >= checkOut) setCheckOut(addDaysIso(val, 1));
                    }}
                    className="w-full min-w-0 border border-[#C8A96A]/30 bg-[#120407]/70 px-3 sm:px-3.5 py-2.5 text-base sm:text-sm text-[#FAF6F0] focus:border-[#C8A96A] focus:outline-none [color-scheme:dark]"
                    required
                  />
                </div>
                <div className="md:col-span-3 min-w-0">
                  <label className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]">
                    Check-Out
                  </label>
                  <input
                    type="date"
                    min={addDaysIso(checkIn, 1)}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full min-w-0 border border-[#C8A96A]/30 bg-[#120407]/70 px-3 sm:px-3.5 py-2.5 text-base sm:text-sm text-[#FAF6F0] focus:border-[#C8A96A] focus:outline-none [color-scheme:dark]"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 md:col-span-3 min-w-0">
                  <div className="min-w-0">
                    <label className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]">
                      Adults
                    </label>
                    <select
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="w-full min-w-0 border border-[#C8A96A]/30 bg-[#120407] px-2.5 sm:px-3 py-2.5 text-base sm:text-sm text-[#FAF6F0] focus:border-[#C8A96A] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Adult" : "Adults"}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="min-w-0">
                    <label className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]">
                      Children
                    </label>
                    <select
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                      className="w-full min-w-0 border border-[#C8A96A]/30 bg-[#120407] px-2.5 sm:px-3 py-2.5 text-base sm:text-sm text-[#FAF6F0] focus:border-[#C8A96A] focus:outline-none"
                    >
                      {[0, 1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Child" : "Children"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="md:col-span-3">
                  <button
                    type="submit"
                    className="btn-royal w-full bg-[#C8A96A] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896] cursor-pointer"
                  >
                    Continue to Enquire
                  </button>
                </div>
              </>
            )}

            {quickTab === "pool" && (
              <>
                <div className="md:col-span-5 min-w-0">
                  <label className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]">
                    Reservation Date
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={poolDate}
                    onChange={(e) => setPoolDate(e.target.value)}
                    className="w-full min-w-0 border border-[#C8A96A]/30 bg-[#120407]/70 px-3 sm:px-3.5 py-2.5 text-base sm:text-sm text-[#FAF6F0] focus:border-[#C8A96A] focus:outline-none [color-scheme:dark]"
                    required
                  />
                </div>
                <div className="md:col-span-4 min-w-0">
                  <label className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]">
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={poolGuests}
                    onChange={(e) =>
                      setPoolGuests(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="w-full min-w-0 border border-[#C8A96A]/30 bg-[#120407]/70 px-3 sm:px-3.5 py-2.5 text-base sm:text-sm text-[#FAF6F0] focus:border-[#C8A96A] focus:outline-none"
                    required
                  />
                </div>
                <div className="md:col-span-3">
                  <button
                    type="submit"
                    className="btn-royal w-full bg-[#C8A96A] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896] cursor-pointer"
                  >
                    View Pool Slots
                  </button>
                </div>
              </>
            )}

            {quickTab === "event" && (
              <>
                <div className="md:col-span-4 min-w-0">
                  <label className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]">
                    Celebration Type
                  </label>
                  <select
                    value={eventCat}
                    onChange={(e) => setEventCat(e.target.value)}
                    className="w-full min-w-0 border border-[#C8A96A]/30 bg-[#120407] px-3 sm:px-3.5 py-2.5 text-base sm:text-sm text-[#FAF6F0] focus:border-[#C8A96A] focus:outline-none"
                  >
                    <option value="wedding">Wedding Ceremony</option>
                    <option value="engagement">Engagement Ceremony</option>
                    <option value="anniversary">Marriage Anniversary</option>
                    <option value="birthday">Birthday Party</option>
                    <option value="weekend_party">Weekend Party</option>
                    <option value="general_event">Family / Private Event</option>
                  </select>
                </div>
                <div className="md:col-span-3 min-w-0">
                  <label className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full min-w-0 border border-[#C8A96A]/30 bg-[#120407]/70 px-3 sm:px-3.5 py-2.5 text-base sm:text-sm text-[#FAF6F0] focus:border-[#C8A96A] focus:outline-none [color-scheme:dark]"
                    required
                  />
                </div>
                <div className="md:col-span-2 min-w-0">
                  <label className="mb-1.5 block text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]">
                    Est. Guests
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5000}
                    value={eventGuests}
                    onChange={(e) =>
                      setEventGuests(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="w-full min-w-0 border border-[#C8A96A]/30 bg-[#120407]/70 px-3 sm:px-3.5 py-2.5 text-base sm:text-sm text-[#FAF6F0] focus:border-[#C8A96A] focus:outline-none"
                  />
                </div>
                <div className="md:col-span-3">
                  <button
                    type="submit"
                    className="btn-royal w-full bg-[#C8A96A] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896] cursor-pointer"
                  >
                    Start Enquiry
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </section>

      {/* 3. ROYAL PHILOSOPHY / ABOUT VIRAAT */}
      <section
        id="experience"
        className="scroll-mt-24 mx-auto max-w-[1380px] px-5 sm:px-6 py-20 sm:py-24 lg:px-10 lg:py-32"
      >
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="About VIRAAT"
              title={settings.aboutHeadline}
              description={settings.aboutDescription}
            />

            <div className="mt-8 border-l-2 border-[#C8A96A] pl-5">
              <p className="font-serif text-xl italic leading-relaxed text-[#2A0810]">
                &ldquo;{settings.aboutVision}&rdquo;
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { title: "Prime Location", sub: "GT Road, Chitaura, Near Medical College" },
                { title: "Hospitality & Stays", sub: "Rooms, suites & attentive service" },
                { title: "Grand Celebrations", sub: "Weddings, engagements & anniversaries" },
                { title: "Leisure & Gatherings", sub: "Swimming pool & private parties" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="border border-[#2A0810]/10 bg-[#F2EBE0]/65 px-4 py-3.5"
                >
                  <div className="font-serif text-lg font-medium text-[#2A0810]">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-xs text-[#5E5154]">{item.sub}</div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="btn-royal inline-flex items-center gap-2.5 bg-[#2A0810] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#DFC896]" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#2A0810]/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2A0810] transition-colors hover:border-[#2A0810]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#7A5E2A]" />
                <span>View Location</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/4.6] overflow-hidden border border-[#C8A96A]/35 bg-[#160409]">
                <ParallaxFrame
                  src="/images/dining-ambiance.jpg"
                  alt="Illustrative luxury hotel reception lobby atrium"
                  className="absolute inset-0 h-full w-full"
                  offset={30}
                />
                <div className="absolute bottom-3 left-3">
                  <VisualCaptionBadge show />
                </div>
              </div>
              {/* Subtle floating architectural caption box */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-7 sm:-left-7 border border-[#C8A96A]/40 bg-[#2A0810] p-6 text-[#FAF6F0] shadow-2xl max-w-[270px]">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#C8A96A]">
                  Fatehpur, Uttar Pradesh
                </p>
                <p className="mt-1.5 font-serif text-xl leading-snug">
                  Gracious stays &amp; royal celebrations near Medical College
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. ROOMS & SUITES — 3D PERSPECTIVE SHOWCASE */}
      <section className="border-y border-[#2A0810]/10 bg-[#F2EBE0] py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Accommodation"
                title="Rooms & Suites"
                description="Refined accommodation categories curated for restful stays, travelling families, and wedding guests. Book directly on WhatsApp for prompt confirmation."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2 border-b border-[#2A0810]/40 pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2A0810] transition-colors hover:border-[#C8A96A] hover:text-[#4A0E1C]"
              >
                <span>Explore All Categories</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rooms.slice(0, 3).map((room, idx) => (
              <Reveal key={room.id} delay={idx * 0.1}>
                <TiltCard3D className="group flex flex-col border border-[#2A0810]/12 bg-[#FAF6F0]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1C050B]">
                    <SafeImage
                      src={room.images?.[0] || "/images/suite-deluxe.jpg"}
                      alt={room.name}
                      fallbackSrc="/images/suite-deluxe.jpg"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120407]/55 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute left-3.5 top-3.5 bg-[#1C050B]/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#DFC896] backdrop-blur-sm">
                      {room.category}
                    </div>
                    {room.isPlaceholderVisual && (
                      <div className="absolute bottom-3 left-3.5">
                        <VisualCaptionBadge show />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-2xl sm:text-[1.75rem] leading-tight text-[#2A0810]">
                        {room.name}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5E5154] line-clamp-3">
                      {room.shortDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-y border-[#2A0810]/10 py-3.5 text-xs text-[#5E5154]">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#9C7E42]" />
                        Up to {room.maxOccupancy} Guests
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-[#9C7E42]" />
                        {room.bedInfo.includes("Configurable")
                          ? "Bedding on Request"
                          : room.bedInfo}
                      </span>
                    </div>

                    <div className="mt-5 flex items-end justify-between gap-4">
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-[#5E5154]">
                          {room.pricePerNight !== null ? "Per Night" : "Tariff"}
                        </span>
                        <span className="font-serif text-xl font-medium text-[#2A0810]">
                          {formatINR(room.pricePerNight, "Tariff on Request")}
                        </span>
                      </div>
                      <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#7A5E2A]">
                        {room.isAvailable
                          ? room.totalUnits !== null
                            ? `${room.totalUnits} Room${room.totalUnits === 1 ? "" : "s"}`
                            : "Request Basis"
                          : "Unavailable"}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-2.5 pt-1">
                      <Link
                        href={`/rooms/${room.slug}`}
                        className="inline-flex items-center justify-center border border-[#2A0810]/25 px-3 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2A0810] transition-colors hover:border-[#2A0810]"
                      >
                        Details
                      </Link>
                      <Link
                        href={`/booking/room?roomId=${room.id}`}
                        className="btn-royal inline-flex items-center justify-center bg-[#2A0810] px-3 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SWIMMING POOL EXPERIENCE — DARK ROYAL BURGUNDY */}
      <section className="relative overflow-hidden bg-[#2A0810] py-24 text-[#FAF6F0] lg:py-32">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden border border-[#C8A96A]/35 bg-[#160409] shadow-2xl">
                <ParallaxFrame
                  src="/images/pool-resort.jpg"
                  alt="Illustrative resort swimming pool at golden hour"
                  className="absolute inset-0 h-full w-full"
                  offset={34}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120407]/50 via-transparent to-transparent" />
                <div className="pointer-events-none absolute bottom-3.5 left-4">
                  <VisualCaptionBadge show />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="lg:col-span-5">
              <SectionHeading
                align="left"
                theme="dark"
                eyebrow="Resort Leisure"
                title="Swimming Pool Reservations"
                description={settings.poolOverview}
              />

              <div className="mt-7 space-y-2.5 border-y border-[#C8A96A]/20 py-5">
                <p className="text-[10.5px] uppercase tracking-[0.24em] text-[#C8A96A]">
                  Configured Booking Sessions ({poolSlots.length})
                </p>
                {poolSlots.slice(0, 3).map((slot) => (
                  <div
                    key={slot.id}
                    className="flex items-center justify-between gap-4 text-sm text-[#FAF6F0]/85"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Waves className="h-3.5 w-3.5 text-[#C8A96A]" />
                      {slot.label}
                    </span>
                    <span className="text-xs text-[#DFC896]/85">
                      {slot.isConfigured
                        ? `${slot.startTime} – ${slot.endTime}`
                        : "Timing via Hotel"}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/booking/pool"
                  className="btn-royal inline-flex items-center gap-2 bg-[#C8A96A] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896]"
                >
                  <span>Reserve Pool Slot</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/swimming-pool"
                  className="inline-flex items-center gap-2 border border-[#FAF6F0]/30 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F0] transition-colors hover:border-[#C8A96A] hover:text-[#DFC896]"
                >
                  <span>Pool Guidelines</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. WEDDINGS & GRAND CELEBRATIONS */}
      <section className="mx-auto max-w-[1380px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Royal Occasions"
            title="Weddings & Grand Celebrations"
            description="Host meaningful milestones wrapped in royal Indian elegance. From timeless wedding vows and engagement blessings to golden anniversaries and family functions."
          />
        </Reveal>

        {/* Feature Editorial Duo */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Link
              href="/weddings-events"
              className="group relative block aspect-[16/11] overflow-hidden border border-[#C8A96A]/30 bg-[#120407]"
            >
              <SafeImage
                src="/images/wedding-lawn.jpg"
                alt="Illustrative grand Indian wedding ceremony lawn at dusk"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120407]/88 via-[#120407]/25 to-transparent" />
              <div className="absolute right-4 top-4">
                <VisualCaptionBadge show />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 text-[#FAF6F0]">
                <p className="text-[10.5px] uppercase tracking-[0.28em] text-[#DFC896]">
                  Grand Ceremonies
                </p>
                <h3 className="mt-1.5 font-serif text-3xl sm:text-4xl">
                  Royal Weddings &amp; Receptions
                </h3>
                <p className="mt-2 max-w-lg text-sm text-[#FAF6F0]/78">
                  Personalised consultations for ceremonies, decor planning, and guest
                  stays on GT Road, Fatehpur.
                </p>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <Link
              href="/weddings-events#engagements"
              className="group relative block aspect-[16/11] lg:aspect-auto lg:h-full overflow-hidden border border-[#C8A96A]/30 bg-[#120407]"
            >
              <SafeImage
                src="/images/banquet-hall.jpg"
                alt="Illustrative luxury banquet hall for engagement and anniversary"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120407]/88 via-[#120407]/25 to-transparent" />
              <div className="absolute right-4 top-4">
                <VisualCaptionBadge show />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#FAF6F0]">
                <p className="text-[10.5px] uppercase tracking-[0.28em] text-[#DFC896]">
                  Timeless Gatherings
                </p>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl">
                  Engagements &amp; Anniversaries
                </h3>
                <p className="mt-2 text-sm text-[#FAF6F0]/78">
                  Candlelit dinners, ring ceremonies, and cherished milestones.
                </p>
              </div>
            </Link>
          </Reveal>
        </div>

        {/* Occasion Index Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {weddingTypes.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between border border-[#2A0810]/12 bg-[#F2EBE0]/65 p-6 transition-colors hover:border-[#C8A96A]">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7A5E2A]">
                    0{idx + 1} · Occasion
                  </span>
                  <h4 className="mt-2 font-serif text-2xl text-[#2A0810]">
                    {pkg.name}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#5E5154]">
                    {pkg.shortDescription}
                  </p>
                </div>
                <Link
                  href={`/event-enquiry?category=${
                    pkg.category === "family_function" || pkg.category === "special_event"
                      ? "general_event"
                      : pkg.category
                  }&packageId=${pkg.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#4A0E1C] hover:text-[#9C7E42]"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-11 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/event-enquiry?category=wedding"
            className="btn-royal inline-flex items-center gap-2.5 bg-[#2A0810] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
          >
            <Calendar className="h-3.5 w-3.5 text-[#DFC896]" />
            <span>Submit Wedding Enquiry</span>
          </Link>
          <a
            href={buildWhatsappUrl({
              routeCategory: "wedding",
              category: "Wedding & Grand Celebration Enquiry",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#2A0810]/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2A0810] hover:border-[#C8A96A] hover:text-[#4A0E1C]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#1B8A4B]" />
            <span>WhatsApp Wedding Desk</span>
          </a>
        </Reveal>
      </section>

      {/* 7. PARTIES & WEEKEND CELEBRATIONS */}
      <section className="relative overflow-hidden bg-[#160409] py-24 text-[#FAF6F0] lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                align="left"
                theme="dark"
                eyebrow="Evenings & Gatherings"
                title="Parties & Weekend Celebrations"
                description="Celebrate birthdays, weekend soirées, private group dinners, and joyful family gatherings with custom hospitality packages tailored by our team."
              />

              <div className="mt-8 space-y-4">
                {partyTypes.map((p) => (
                  <div
                    key={p.id}
                    className="border border-[#C8A96A]/22 bg-[#2A0810]/55 p-4 transition-colors hover:border-[#C8A96A]/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-xl text-[#FAF6F0]">
                        {p.name}
                      </h3>
                      <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#C8A96A]">
                        {formatINR(p.price, "Rate on Request")}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#FAF6F0]/70">
                      {p.shortDescription}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/celebrations"
                  className="btn-royal inline-flex items-center gap-2 bg-[#C8A96A] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896]"
                >
                  <PartyPopper className="h-3.5 w-3.5" />
                  <span>Explore Celebrations</span>
                </Link>
                <Link
                  href="/event-enquiry?category=birthday"
                  className="inline-flex items-center gap-2 border border-[#FAF6F0]/30 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F0] hover:border-[#C8A96A]"
                >
                  <span>Reserve a Party</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden border border-[#C8A96A]/30 bg-[#160409]">
                <ParallaxFrame
                  src="/images/celebration-party.jpg"
                  alt="Illustrative twilight weekend party and birthday celebration lounge"
                  className="absolute inset-0 h-full w-full"
                  offset={30}
                />
                <div className="absolute bottom-3.5 right-4">
                  <VisualCaptionBadge show />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. RESORT EXPERIENCE PANORAMA */}
      <section className="mx-auto max-w-[1380px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Resort Experience"
            title={settings.resortHeadline}
            description={settings.resortDescription}
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="relative aspect-[16/8] min-h-[260px] sm:min-h-[300px] overflow-hidden border border-[#C8A96A]/35 bg-[#160409]">
            <ParallaxFrame
              src="/images/resort-grounds.jpg"
              alt="Illustrative luxury resort garden courtyard pavilion at sunset"
              className="absolute inset-0 h-full w-full"
              offset={40}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120407]/60 via-transparent to-transparent" />
            <div className="pointer-events-none absolute bottom-4 left-4">
              <VisualCaptionBadge show />
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(settings.resortHighlights || []).map((item, idx) => (
            <Reveal key={idx} delay={idx * 0.05}>
              <div className="flex items-start gap-3 border border-[#2A0810]/10 bg-[#F2EBE0]/60 p-5 h-full">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[#C8A96A] text-[#7A5E2A]">
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-sm leading-relaxed text-[#2A0810]">
                  {item}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            href="/resort"
            className="inline-flex items-center gap-2 border-b border-[#2A0810]/40 pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2A0810] hover:border-[#C8A96A] hover:text-[#4A0E1C]"
          >
            <span>Explore Full Resort Experience</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* 9. CURATED PHOTO & VIDEO GALLERY PREVIEW */}
      <section className="border-t border-[#2A0810]/10 bg-[#F2EBE0] py-24 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Visual Archive"
                title="Curated Gallery"
                description="Explore our showcase of architecture, suites, swimming pool, and celebration concepts. Message us on WhatsApp for current property views or visits."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/gallery"
                className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
              >
                <ImageIcon className="h-3.5 w-3.5 text-[#DFC896]" />
                <span>Open Full Gallery</span>
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGallery.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <Link
                  href="/gallery"
                  className="group relative block aspect-[4/3] overflow-hidden border border-[#2A0810]/12 bg-[#120407]"
                >
                  <SafeImage
                    src={item.thumbnailUrl || item.mediaUrl}
                    alt={item.altText}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120407]/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  {item.isPlaceholderVisual && (
                    <div className="pointer-events-none absolute right-3 top-3">
                      <VisualCaptionBadge show />
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-[#FAF6F0]">
                    <span className="text-[9.5px] uppercase tracking-[0.24em] text-[#DFC896]">
                      {GALLERY_CATEGORIES.find((c) => c.value === item.category)
                        ?.label || item.category}
                    </span>
                    <div className="font-serif text-xl leading-snug">
                      {item.title}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. DIRECT LOCATION & CONCIERGE BAND */}
      <section className="bg-[#2A0810] py-20 text-[#FAF6F0]">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#C8A96A]">
                <span className="h-px w-6 bg-[#C8A96A]/70" />
                <span>Visit Or Speak With Us</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.1]">
                Plan Your Visit to VIRAAT, Fatehpur
              </h2>
              <p className="text-sm leading-relaxed text-[#FAF6F0]/75">
                {settings.address}.{" "}
                <span className="text-[#DFC896]">{settings.landmark}.</span> Reach
                our reservation and celebration desk directly for real-time guidance.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                {phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-center gap-2 border border-[#C8A96A]/35 bg-[#1C050B]/70 px-3 py-3 text-xs font-medium tracking-wide text-[#FAF6F0] transition-colors hover:border-[#C8A96A] hover:text-[#DFC896]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C8A96A]" />
                    <span>{phone}</span>
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsappUrl({
                    phone: settings.whatsappNumber,
                    category: "Direct Reservation Enquiry",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal inline-flex items-center gap-2 bg-[#C8A96A] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={settings.mapsLinkUrl || BRAND.mapsLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#FAF6F0]/25 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F0] hover:border-[#C8A96A]"
                >
                  <span>Open Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <LocationDirectionsCard
                mapsLinkUrl={settings.mapsLinkUrl || BRAND.mapsLinkUrl}
                compact
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
