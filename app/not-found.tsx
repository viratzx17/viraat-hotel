import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ViraatLogo } from "@/components/brand/ViraatLogo";

export default function NotFound() {
  return (
    <div className="flex min-h-[82vh] flex-col items-center justify-center bg-[#160409] px-6 py-32 text-center text-[#FAF6F0]">
      <ViraatLogo variant="light" size="md" />
      <p className="mt-8 text-[11px] uppercase tracking-[0.34em] text-[#C8A96A]">
        Error 404
      </p>
      <h1 className="mt-2 font-serif text-5xl sm:text-6xl font-normal">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF6F0]/70">
        The page you are looking for may have moved or is currently unavailable.
        Return to our homepage to explore rooms, swimming pool reservations, and
        grand celebrations.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="btn-royal inline-flex items-center gap-2 bg-[#C8A96A] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/booking/room"
          className="inline-flex items-center border border-[#C8A96A]/45 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#DFC896] hover:bg-[#4A0E1C]"
        >
          Book a Room
        </Link>
      </div>
    </div>
  );
}
