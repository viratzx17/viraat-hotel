import React from "react";
import { Compass, ExternalLink, MapPin, MessageCircle, Navigation } from "lucide-react";
import { CONTACT_CONFIG } from "@/config/contact";
import { createQuickWhatsappUrl } from "@/lib/whatsapp";
import { SafeImage } from "@/components/ui/SafeImage";

interface LocationDirectionsCardProps {
  mapsLinkUrl?: string;
  compact?: boolean;
}

/**
 * Pure frontend editorial Location & Directions visual card.
 * Opens a standard external Google Maps link — ZERO Google Maps API,
 * ZERO third-party map embeds or API keys required.
 */
export function LocationDirectionsCard({
  mapsLinkUrl = CONTACT_CONFIG.googleMapsUrl,
  compact = false,
}: LocationDirectionsCardProps) {
  return (
    <div className="relative overflow-hidden border border-[#C8A96A]/40 bg-[#120407] text-[#FAF6F0]">
      {/* Architectural dusk backdrop */}
      <SafeImage
        src="/images/hero-palace.jpg"
        alt="VIRAAT HOTEL & RESTAURANT location backdrop — GT Road, Chitaura, Fatehpur"
        className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover opacity-30 scale-[1.03]"
      />
      {/* Refined radial compass rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(200,169,106,0.16)_0%,rgba(18,4,7,0.88)_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-72 w-72 rounded-full border border-[#C8A96A]/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-4 h-52 w-52 rounded-full border border-[#C8A96A]/12"
      />
      <div
        aria-hidden="true"
        style={{ backgroundSize: "44px 44px" }}
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(200,169,106,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(200,169,106,0.06)_1px,transparent_1px)]"
      />

      <div
        className={`relative z-10 flex flex-col justify-between ${
          compact ? "p-7 sm:p-9 min-h-[310px]" : "p-8 sm:p-12 lg:flex-row lg:items-center gap-8"
        }`}
      >
        <div className="space-y-4 max-w-xl">
          <div className="inline-flex items-center gap-2 border border-[#C8A96A]/40 bg-[#1C050B]/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#DFC896] backdrop-blur-sm">
            <Compass className="h-3.5 w-3.5 text-[#C8A96A]" />
            <span>Destination · Fatehpur, Uttar Pradesh</span>
          </div>

          <div className="flex items-start gap-3">
            <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C8A96A] bg-[#2A0810] text-[#DFC896]">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl leading-tight text-[#FAF6F0]">
                {CONTACT_CONFIG.brandName}
              </h3>
              <p className="mt-1 text-sm text-[#FAF6F0]/82">
                {CONTACT_CONFIG.address}
              </p>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.2em] text-[#DFC896]">
                {CONTACT_CONFIG.landmark}
              </p>
            </div>
          </div>

          <ul className="space-y-1.5 pt-2 text-xs text-[#FAF6F0]/75">
            {CONTACT_CONFIG.directionsHighlights.map((line) => (
              <li key={line} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#C8A96A]" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`flex flex-col gap-3 ${
            compact ? "mt-7 sm:flex-row" : "shrink-0 sm:flex-row lg:flex-col lg:min-w-[240px]"
          }`}
        >
          <a
            href={mapsLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal inline-flex items-center justify-center gap-2 bg-[#C8A96A] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896]"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>Open Google Maps</span>
            <ExternalLink className="h-3 w-3 opacity-75" />
          </a>
          <a
            href={createQuickWhatsappUrl({
              category: "contact",
              label: "Google Maps Pin & Arrival Directions",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-[#FAF6F0]/30 bg-[#1C050B]/70 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF6F0] backdrop-blur-sm transition-colors hover:border-[#C8A96A] hover:text-[#DFC896]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
            <span>Request Pin on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
