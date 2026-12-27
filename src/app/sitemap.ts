import type { MetadataRoute } from "next";
import { courses } from "@/lib/courses";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-27");

  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: absoluteUrl("/for-doctors"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/workshops"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/for-non-doctors"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/courses"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...courses.map((c) => ({
      url: absoluteUrl(`/courses/${c.slug}`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { url: absoluteUrl("/about"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/contact"), lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
