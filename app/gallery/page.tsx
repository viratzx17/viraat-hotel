import React from "react";
import type { Metadata } from "next";
import { getGalleryItems } from "@/lib/data";
import { PageBanner } from "@/components/layout/PageBanner";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "Photo & Video Gallery",
  description:
    "Browse the photo and video gallery of VIRAAT HOTEL & RESTAURANT in Fatehpur — exterior, rooms, swimming pool, resort spaces, weddings, engagements, and parties.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const items = getGalleryItems();

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Visual Archive"
        title="Photo & Video Gallery"
        subtitle="Explore exterior views, suites, swimming pool leisure, resort grounds, royal weddings, engagements, birthdays, and evening celebrations."
        imageUrl="/images/hero-palace.jpg"
        imageAlt="Illustrative VIRAAT hotel gallery banner"
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-16 lg:px-10 lg:py-20">
        <GalleryClient items={items} />
      </section>
    </div>
  );
}
