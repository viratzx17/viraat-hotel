import React from "react";
import {
  getActiveEventPackages,
  getActivePoolData,
  getActiveRooms,
  getGalleryItems,
  getSiteSettings,
} from "@/lib/data";
import { HomeExperience } from "@/components/home/HomeExperience";

export default function HomePage() {
  const settings = getSiteSettings();
  const rooms = getActiveRooms();
  const poolData = getActivePoolData();
  const eventPackages = getActiveEventPackages();
  const gallery = getGalleryItems();

  return (
    <HomeExperience
      settings={settings}
      rooms={rooms}
      poolSlots={poolData.slots}
      eventPackages={eventPackages}
      gallery={gallery}
    />
  );
}
