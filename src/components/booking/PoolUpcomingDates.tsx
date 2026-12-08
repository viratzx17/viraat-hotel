"use client";

import React, { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { addDaysIso, getTodayIso } from "@/lib/utils";

const emptySubscribe = () => () => {};
const getServerSnapshot = () => null;

const PLACEHOLDER_INDICES = [0, 1, 2, 3, 4, 5] as const;

export interface PoolUpcomingDatesProps {
  /** Number of upcoming calendar days to offer as quick WhatsApp enquiry shortcuts (default: 6) */
  days?: number;
}

/**
 * Renders quick-select calendar day shortcuts on the client side using
 * `useSyncExternalStore` so statically prerendered Vercel builds NEVER display
 * stale build-time dates and NEVER trigger React hydration mismatches.
 *
 * NOTE: These tiles represent calendar dates for prefilling a WhatsApp enquiry
 * only — they do NOT claim live slot availability or confirmed reservations.
 */
export function PoolUpcomingDates({ days = 6 }: PoolUpcomingDatesProps) {
  const clientToday = useSyncExternalStore(
    emptySubscribe,
    getTodayIso,
    getServerSnapshot
  );

  const upcoming = useMemo(() => {
    if (!clientToday) return null;
    const count = Math.max(1, Math.min(days, 14));
    return Array.from({ length: count }, (_, i) => addDaysIso(clientToday, i));
  }, [clientToday, days]);

  if (!upcoming) {
    return (
      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {PLACEHOLDER_INDICES.map((i) => (
          <Link
            key={i}
            href="/booking/pool"
            aria-label="Choose a swimming pool enquiry date"
            className="flex min-h-[82px] flex-col items-center justify-center border border-[#C8A96A]/25 bg-[#2A0810]/60 p-3 text-center transition-colors hover:border-[#C8A96A]"
          >
            <span className="h-2.5 w-8 bg-[#C8A96A]/20" />
            <span className="mt-2 h-6 w-7 bg-[#FAF6F0]/15" />
            <span className="mt-1.5 h-2.5 w-7 bg-[#C8A96A]/15" />
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {upcoming.map((d) => {
        const dt = new Date(`${d}T00:00:00Z`);
        const weekday = dt.toLocaleDateString("en-IN", {
          weekday: "short",
          timeZone: "UTC",
        });
        const dayNum = dt.getUTCDate();
        const month = dt.toLocaleDateString("en-IN", {
          month: "short",
          timeZone: "UTC",
        });
        return (
          <Link
            key={d}
            href={`/booking/pool?date=${d}`}
            aria-label={`Enquire for ${weekday}, ${dayNum} ${month}`}
            className="flex min-h-[82px] flex-col items-center justify-center border border-[#C8A96A]/30 bg-[#2A0810]/70 p-3 text-center transition-colors hover:border-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#180409] active:scale-[0.98]"
          >
            <div className="text-[10px] uppercase tracking-wider opacity-75">
              {weekday}
            </div>
            <div className="font-serif text-2xl font-semibold leading-tight">
              {dayNum}
            </div>
            <div className="text-[10px] uppercase opacity-75">{month}</div>
          </Link>
        );
      })}
    </div>
  );
}

export default PoolUpcomingDates;
