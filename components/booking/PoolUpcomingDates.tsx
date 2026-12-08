"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { addDaysIso, getTodayIso } from "@/lib/utils";

/**
 * Renders the next 6 upcoming calendar dates on the client side so statically
 * pre-rendered deployments never display stale build-time dates.
 */
export function PoolUpcomingDates() {
  const upcoming = useMemo(() => {
    const today = getTodayIso();
    return Array.from({ length: 6 }, (_, i) => addDaysIso(today, i));
  }, []);

  return (
    <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {upcoming.map((d) => {
        const dt = new Date(`${d}T00:00:00Z`);
        return (
          <Link
            key={d}
            href={`/booking/pool?date=${d}`}
            suppressHydrationWarning
            className="border border-[#C8A96A]/30 bg-[#2A0810]/70 p-3 text-center transition-colors hover:border-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#180409] active:scale-[0.98]"
          >
            <div className="text-[10px] uppercase tracking-wider opacity-75">
              {dt.toLocaleDateString("en-IN", {
                weekday: "short",
                timeZone: "UTC",
              })}
            </div>
            <div className="font-serif text-2xl font-semibold">
              {dt.getUTCDate()}
            </div>
            <div className="text-[10px] uppercase opacity-75">
              {dt.toLocaleDateString("en-IN", {
                month: "short",
                timeZone: "UTC",
              })}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
