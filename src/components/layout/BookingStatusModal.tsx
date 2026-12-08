"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Search,
  Calendar,
  Users,
  MessageCircle,
  Info,
} from "lucide-react";
import { CONTACT_CONFIG } from "@/config/contact";
import type { LocalEnquiryRef } from "@/lib/types";
import {
  findLocalEnquiryRef,
  formatDisplayDate,
  getLocalEnquiryRefs,
} from "@/lib/utils";
import { createQuickWhatsappUrl } from "@/lib/whatsapp";

export function BookingStatusModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && <BookingStatusDialogContent onClose={onClose} />}
    </AnimatePresence>
  );
}

function BookingStatusDialogContent({ onClose }: { onClose: () => void }) {
  const [reference, setReference] = useState("");
  const [notFoundRef, setNotFoundRef] = useState<string | null>(null);
  const [result, setResult] = useState<LocalEnquiryRef | null>(null);
  const [recent] = useState<LocalEnquiryRef[]>(() =>
    getLocalEnquiryRefs().slice(0, 4)
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = reference.trim().toUpperCase();
    if (!cleaned) {
      setError("Please enter your temporary enquiry reference ID (e.g. VIR-RM-...).");
      return;
    }
    setError(null);
    const localMatch = findLocalEnquiryRef(cleaned);
    if (localMatch) {
      setResult(localMatch);
      setNotFoundRef(null);
    } else {
      setResult(null);
      setNotFoundRef(cleaned);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, pointerEvents: "none" }}
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry References"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#120407]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[90svh] overflow-y-auto overscroll-contain border border-[#C8A96A]/35 bg-[#FAF6F0] p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#7A5E2A]">
              WhatsApp Follow-Up
            </p>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#2A0810]">
              Enquiry References
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-[#5E5154] hover:text-[#2A0810] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-[#5E5154]">
          All bookings at <strong>{CONTACT_CONFIG.brandName}</strong> are
          confirmed manually over WhatsApp or phone. Enter any reference ID
          below to quickly message the hotel desk for an update.
        </p>

        <form
          onSubmit={handleLookup}
          className="mt-5 flex flex-col sm:flex-row gap-2.5"
        >
          <input
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value.toUpperCase())}
            placeholder="e.g. VIR-RM-20260415-1234"
            className="input-luxury flex-1 font-mono text-sm uppercase tracking-wider"
          />
          <button
            type="submit"
            className="btn-royal inline-flex items-center justify-center gap-2 bg-[#2A0810] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] hover:bg-[#4A0E1C] cursor-pointer"
          >
            <Search className="h-4 w-4" />
            <span>Find</span>
          </button>
        </form>

        {error && <p className="mt-3 text-xs text-rose-800">{error}</p>}

        {notFoundRef && (
          <div className="mt-4 border border-[#C8A96A]/45 bg-white p-4 text-xs text-[#5E5154] space-y-3">
            <p>
              Reference{" "}
              <strong className="font-mono text-[#2A0810]">{notFoundRef}</strong>{" "}
              is not saved in this browser&apos;s temporary history. Message our
              desk directly on WhatsApp to check confirmation status.
            </p>
            <a
              href={createQuickWhatsappUrl({
                category: "contact",
                label: "Enquiry Status Follow-Up",
                referenceId: notFoundRef,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal inline-flex w-full items-center justify-center gap-2 bg-[#2A0810] px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>Follow Up on WhatsApp</span>
            </a>
          </div>
        )}

        {result && (
          <div className="mt-5 border border-[#C8A96A]/40 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A0810]/10 pb-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#5E5154]">
                  Temporary Enquiry Ref
                </div>
                <div className="font-mono text-sm font-semibold text-[#2A0810]">
                  {result.referenceId}
                </div>
              </div>
              <span className="inline-flex items-center border border-amber-700/30 bg-amber-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-800">
                Enquiry · Confirm via WhatsApp
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-[#5E5154]">Category</dt>
                <dd className="mt-0.5 font-medium text-[#1C1416]">
                  {result.categoryLabel}
                </dd>
              </div>
              <div>
                <dt className="text-[#5E5154] inline-flex items-center gap-1">
                  <Users className="h-3 w-3" /> Guests
                </dt>
                <dd className="mt-0.5 font-medium text-[#1C1416]">
                  {result.guestCount}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[#5E5154] inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" />{" "}
                  {result.checkOutDate ? "Preferred Dates" : "Preferred Date"}
                </dt>
                <dd className="mt-0.5 font-medium text-[#1C1416]">
                  {formatDisplayDate(result.bookingDate)}
                  {result.checkOutDate
                    ? ` → ${formatDisplayDate(result.checkOutDate)}`
                    : ""}
                </dd>
              </div>
            </dl>

            {result.summary && (
              <p className="mt-3 border-t border-[#2A0810]/10 pt-2.5 text-xs text-[#5E5154]">
                {result.summary}
              </p>
            )}

            <a
              href={createQuickWhatsappUrl({
                overrideNumber: result.deskWhatsapp,
                label: `${result.categoryLabel} Follow-Up`,
                date: result.checkOutDate
                  ? `${result.bookingDate} to ${result.checkOutDate}`
                  : result.bookingDate,
                guests: result.guestCount,
                details: result.summary,
                referenceId: result.referenceId,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#2A0810] px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>Follow Up on WhatsApp ({result.deskDisplay})</span>
            </a>
          </div>
        )}

        {recent.length > 0 && !result && (
          <div className="mt-6 border-t border-[#2A0810]/10 pt-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A5E2A]">
              Recent Enquiry References (This Browser)
            </p>
            <div className="mt-2.5 space-y-2">
              {recent.map((item) => (
                <button
                  key={item.referenceId}
                  type="button"
                  onClick={() => {
                    setReference(item.referenceId);
                    setResult(item);
                    setNotFoundRef(null);
                  }}
                  className="flex w-full items-center justify-between border border-[#2A0810]/12 bg-white px-3.5 py-2.5 text-left text-xs transition-colors hover:border-[#C8A96A] cursor-pointer"
                >
                  <div>
                    <div className="font-mono font-semibold text-[#2A0810]">
                      {item.referenceId}
                    </div>
                    <div className="text-[11px] text-[#5E5154]">
                      {item.categoryLabel} ·{" "}
                      {formatDisplayDate(item.bookingDate)}
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-[#7A5E2A]">
                    Select
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 flex items-start gap-2 border-t border-[#2A0810]/10 pt-3 text-[11px] text-[#5E5154]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C7E42]" />
          <span>
            No personal details (phone numbers or emails) are saved in this
            browser. Temporary references are stored locally solely for your
            convenience.
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
