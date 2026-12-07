import type { MetadataRoute } from "next";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

const priority: Partial<Record<keyof typeof routes, number>> = { home: 1, programs: 0.9, pricing: 0.9 };

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(routes).map(([key, r]) => ({
    url: new URL(r.href, siteConfig.url).toString(),
    changeFrequency: key === "resources" ? "weekly" : "monthly",
    priority: priority[key as keyof typeof routes] ?? (["terms", "privacy", "fairPlay"].includes(key) ? 0.3 : 0.7),
  }));
}
