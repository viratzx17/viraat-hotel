import type { MetadataRoute } from "next";
import { getSafeSiteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSafeSiteUrl();
  const lastModified = new Date();

  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/rooms", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/booking/room", priority: 0.95, changeFrequency: "daily" as const },
    { path: "/resort", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/swimming-pool", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/booking/pool", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/weddings-events", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/celebrations", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/event-enquiry", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/gallery", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/cancellation-policy", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
