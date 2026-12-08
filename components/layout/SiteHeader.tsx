"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  BedDouble,
  Waves,
  Sparkles,
  BookmarkCheck,
  PartyPopper,
} from "lucide-react";
import { ViraatLogo } from "@/components/brand/ViraatLogo";
import { BRAND } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { BookingStatusModal } from "./BookingStatusModal";

interface SiteHeaderProps {
  customLogoUrl?: string | null;
  phonePrimary?: string;
}

const PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Resort Experience", href: "/resort" },
  { label: "Swimming Pool", href: "/swimming-pool" },
  {
    label: "Weddings & Events",
    href: "/weddings-events",
    dropdown: [
      {
        label: "Weddings & Grand Events",
        href: "/weddings-events",
        desc: "Ceremonies, engagements & anniversaries",
      },
      {
        label: "Event Enquiry Form",
        href: "/event-enquiry",
        desc: "Prefilled WhatsApp enquiry consultation",
      },
      {
        label: "Parties & Celebrations",
        href: "/celebrations",
        desc: "Birthdays, weekends & private gatherings",
      },
    ],
  },
  { label: "Celebrations", href: "/celebrations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader({
  customLogoUrl,
  phonePrimary = BRAND.phones[0].display,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [bookMenuOpen, setBookMenuOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Automatically closes mobile drawer whenever route `pathname` changes
  const mobileOpen = mobileOpenPath === pathname;
  const setMobileOpen = (open: boolean) =>
    setMobileOpenPath(open ? pathname : null);

  const isHeroTransparent = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll only while mobile drawer is open (restores prior value cleanly)
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  // Close dropdowns / drawer on outside pointerdown or Escape key
  useEffect(() => {
    if (!openDropdown && !bookMenuOpen && !mobileOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
        setBookMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setBookMenuOpen(false);
        setMobileOpenPath(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDropdown, bookMenuOpen, mobileOpen]);

  const solidHeader = scrolled || !isHeroTransparent || mobileOpen;

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 pt-[env(safe-area-inset-top)]",
          solidHeader
            ? "border-b border-[#C8A96A]/20 bg-[#1C050B]/95 shadow-[0_12px_40px_rgba(12,2,5,0.35)] backdrop-blur-md"
            : "border-b border-white/10 bg-gradient-to-b from-[#120407]/82 via-[#120407]/38 to-transparent"
        )}
      >
        {/* Subtle top hospitality strip on large desktop when not scrolled */}
        <div
          aria-hidden={scrolled}
          className={cn(
            "hidden xl:flex items-center justify-between border-b border-[#C8A96A]/15 px-8 text-[10.5px] tracking-[0.18em] text-[#FAF6F0]/75 transition-all duration-300 overflow-hidden",
            scrolled
              ? "h-0 border-b-0 opacity-0 pointer-events-none invisible"
              : "h-8 opacity-100"
          )}
        >
          <span className="uppercase">
            GT Road, Chitaura · Near Medical College · Fatehpur, Uttar Pradesh
          </span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              tabIndex={scrolled ? -1 : 0}
              onClick={() => setStatusModalOpen(true)}
              className="inline-flex items-center gap-1.5 uppercase hover:text-[#C8A96A] transition-colors cursor-pointer"
            >
              <BookmarkCheck className="h-3 w-3" />
              <span>My Enquiry Refs</span>
            </button>
            <a
              tabIndex={scrolled ? -1 : 0}
              href={`tel:${phonePrimary.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-[#C8A96A] transition-colors"
            >
              <Phone className="h-3 w-3 text-[#C8A96A]" />
              <span>{phonePrimary}</span>
            </a>
          </div>
        </div>

        {/* Main floating navigation bar */}
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 h-[72px] lg:h-[78px]">
          <Link
            href="/"
            onClick={() => {
              setMobileOpen(false);
              setOpenDropdown(null);
              setBookMenuOpen(false);
            }}
            className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A96A] py-1 shrink-0"
            aria-label="VIRAAT HOTEL & RESTAURANT Home"
          >
            <ViraatLogo
              variant="light"
              size="sm"
              customLogoUrl={customLogoUrl}
            />
          </Link>

          {/* Desktop nav links */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center gap-5 2xl:gap-6"
          >
            {PRIMARY_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.dropdown) {
                const isOpen = openDropdown === item.label;
                return (
                  <div
                    key={item.href}
                    className="relative flex items-center"
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setOpenDropdown(item.label);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === "mouse") setOpenDropdown(null);
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className={cn(
                        "py-2 text-[11px] font-medium uppercase tracking-[0.14em] whitespace-nowrap transition-colors",
                        active
                          ? "text-[#DFC896]"
                          : "text-[#FAF6F0]/85 hover:text-[#DFC896]"
                      )}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-haspopup="menu"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : item.label)
                      }
                      className={cn(
                        "p-1 transition-transform cursor-pointer",
                        active ? "text-[#DFC896]" : "text-[#FAF6F0]/75 hover:text-[#DFC896]",
                        isOpen && "rotate-180"
                      )}
                    >
                      <ChevronDown className="h-3 w-3" />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4, pointerEvents: "none" }}
                          transition={{ duration: 0.18 }}
                          role="menu"
                          className="absolute left-0 top-full pt-2 w-72 z-50"
                        >
                          <div className="border border-[#C8A96A]/25 bg-[#1C050B]/98 p-2 shadow-2xl backdrop-blur-xl">
                            {item.dropdown.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className="block px-3.5 py-3 transition-colors hover:bg-[#4A0E1C]/60"
                              >
                                <div className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#FAF6F0]">
                                  {sub.label}
                                </div>
                                <div className="mt-0.5 text-[11px] text-[#FAF6F0]/60">
                                  {sub.desc}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-2 text-[11px] font-medium uppercase tracking-[0.14em] whitespace-nowrap transition-colors",
                    active
                      ? "text-[#DFC896]"
                      : "text-[#FAF6F0]/85 hover:text-[#DFC896]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px bg-[#C8A96A]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Prominent Book Now dropdown (hover gated strictly to mouse pointerType to prevent tablet double-toggle!) */}
            <div
              className="relative hidden sm:block"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setBookMenuOpen(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setBookMenuOpen(false);
              }}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={bookMenuOpen}
                onClick={() => setBookMenuOpen((prev) => !prev)}
                className="btn-royal inline-flex items-center gap-2 border border-[#C8A96A] bg-[#C8A96A] px-4 lg:px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C050B] hover:bg-[#DFC896] cursor-pointer whitespace-nowrap"
              >
                <span>Book Now</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    bookMenuOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {bookMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4, pointerEvents: "none" }}
                    transition={{ duration: 0.18 }}
                    role="menu"
                    /* Uses pt-1.5 invisible bridge (not mt-1.5) so mouse never hits a gap! */
                    className="absolute right-0 top-full pt-1.5 w-72 z-50"
                  >
                    <div className="border border-[#C8A96A]/30 bg-[#1C050B]/98 p-2 shadow-2xl backdrop-blur-xl">
                      <Link
                        href="/booking/room"
                        role="menuitem"
                        onClick={() => setBookMenuOpen(false)}
                        className="flex items-start gap-3 px-3.5 py-3 transition-colors hover:bg-[#4A0E1C]/60"
                      >
                        <BedDouble className="mt-0.5 h-4 w-4 text-[#C8A96A] shrink-0" />
                        <div>
                          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                            Room Booking
                          </div>
                          <div className="text-[11px] text-[#FAF6F0]/60">
                            Enquire stays directly on WhatsApp
                          </div>
                        </div>
                      </Link>
                      <Link
                        href="/booking/pool"
                        role="menuitem"
                        onClick={() => setBookMenuOpen(false)}
                        className="flex items-start gap-3 px-3.5 py-3 transition-colors hover:bg-[#4A0E1C]/60"
                      >
                        <Waves className="mt-0.5 h-4 w-4 text-[#C8A96A] shrink-0" />
                        <div>
                          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                            Swimming Pool Slot
                          </div>
                          <div className="text-[11px] text-[#FAF6F0]/60">
                            Select session &amp; package via WhatsApp
                          </div>
                        </div>
                      </Link>
                      <Link
                        href="/event-enquiry?category=wedding"
                        role="menuitem"
                        onClick={() => setBookMenuOpen(false)}
                        className="flex items-start gap-3 px-3.5 py-3 transition-colors hover:bg-[#4A0E1C]/60"
                      >
                        <Sparkles className="mt-0.5 h-4 w-4 text-[#C8A96A] shrink-0" />
                        <div>
                          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                            Wedding &amp; Event Enquiry
                          </div>
                          <div className="text-[11px] text-[#FAF6F0]/60">
                            Weddings, engagements &amp; anniversaries
                          </div>
                        </div>
                      </Link>
                      <Link
                        href="/event-enquiry?category=weekend_party"
                        role="menuitem"
                        onClick={() => setBookMenuOpen(false)}
                        className="flex items-start gap-3 px-3.5 py-3 transition-colors hover:bg-[#4A0E1C]/60"
                      >
                        <PartyPopper className="mt-0.5 h-4 w-4 text-[#C8A96A] shrink-0" />
                        <div>
                          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                            Party Enquiry
                          </div>
                          <div className="text-[11px] text-[#FAF6F0]/60">
                            Birthday, weekend &amp; private parties
                          </div>
                        </div>
                      </Link>
                      <div className="my-1 border-t border-[#C8A96A]/15" />
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setBookMenuOpen(false);
                          setStatusModalOpen(true);
                        }}
                        className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-[11px] uppercase tracking-[0.16em] text-[#C8A96A] hover:bg-[#4A0E1C]/40 cursor-pointer"
                      >
                        <BookmarkCheck className="h-3.5 w-3.5" />
                        <span>Follow Up on Reference</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Compact mobile book CTA (meets 40px+ comfortable touch height) */}
            <Link
              href="/booking/room"
              onClick={() => setMobileOpen(false)}
              className="sm:hidden inline-flex h-10 items-center justify-center border border-[#C8A96A] bg-[#C8A96A] px-3.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#1C050B] active:scale-95 transition-transform"
            >
              Book
            </Link>

            {/* Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => {
                setBookMenuOpen(false);
                setOpenDropdown(null);
                setMobileOpen(!mobileOpen);
              }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center border border-[#C8A96A]/35 text-[#FAF6F0] transition-colors hover:border-[#C8A96A] hover:text-[#DFC896] active:bg-[#4A0E1C]/60 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Subtle champagne-gold reading progress hairline */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="pointer-events-none h-[1.5px] w-full bg-[#C8A96A]/75"
        />
      </header>

      {/* Premium Full-Screen Mobile / Tablet Navigation Drawer (z-[48] sits cleanly above FloatingConcierge z-[35]) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[48] bg-[#120407]/98 pt-[calc(74px+env(safe-area-inset-top))] pb-[env(safe-area-inset-bottom)] backdrop-blur-xl xl:hidden overflow-y-auto overscroll-contain"
          >
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex min-h-full max-w-lg flex-col justify-between px-6 py-7"
            >
              <div>
                <div className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#C8A96A]">
                  Navigation
                </div>
                <nav className="divide-y divide-[#C8A96A]/15 border-y border-[#C8A96A]/15">
                  {PRIMARY_LINKS.map((item, idx) => {
                    const active =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.028 }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex items-center justify-between py-3.5 font-serif text-2xl transition-colors active:text-[#DFC896]",
                            active
                              ? "text-[#DFC896]"
                              : "text-[#FAF6F0] hover:text-[#DFC896]"
                          )}
                        >
                          <span>{item.label}</span>
                          <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#C8A96A]/60">
                            0{idx + 1}
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* Quick Reservation Buttons */}
                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <Link
                    href="/booking/room"
                    onClick={() => setMobileOpen(false)}
                    className="btn-royal flex items-center justify-center gap-2 bg-[#C8A96A] px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C050B]"
                  >
                    <BedDouble className="h-4 w-4" />
                    <span>Book a Room</span>
                  </Link>
                  <Link
                    href="/booking/pool"
                    onClick={() => setMobileOpen(false)}
                    className="btn-royal flex items-center justify-center gap-2 border border-[#C8A96A]/50 px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0]"
                  >
                    <Waves className="h-4 w-4 text-[#C8A96A]" />
                    <span>Book Pool Slot</span>
                  </Link>
                  <Link
                    href="/event-enquiry"
                    onClick={() => setMobileOpen(false)}
                    className="btn-royal sm:col-span-2 flex items-center justify-center gap-2 border border-[#FAF6F0]/25 px-4 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF6F0]"
                  >
                    <Sparkles className="h-4 w-4 text-[#C8A96A]" />
                    <span>Wedding, Event &amp; Party Enquiry</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setStatusModalOpen(true);
                    }}
                    className="sm:col-span-2 flex items-center justify-center gap-2 py-3 text-[11px] uppercase tracking-[0.2em] text-[#C8A96A] cursor-pointer"
                  >
                    <BookmarkCheck className="h-3.5 w-3.5" />
                    <span>Follow Up on Enquiry Ref</span>
                  </button>
                </div>
              </div>

              <div className="mt-8 border-t border-[#C8A96A]/15 pt-6 text-center text-xs text-[#FAF6F0]/65">
                <p className="text-[#FAF6F0]/85">{BRAND.fullAddress}</p>
                <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[#DFC896]">
                  {BRAND.phones.map((p) => (
                    <a key={p.raw} href={p.href} className="py-1 hover:underline">
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BookingStatusModal
        open={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
      />
    </>
  );
}
