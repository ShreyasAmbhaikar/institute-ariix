import type { MetadataRoute } from "next";
import { courses } from "@/lib/courses";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), priority: 1 },
    { url: absoluteUrl("/for-doctors"), priority: 0.9 },
    { url: absoluteUrl("/workshops"), priority: 0.9 },
    { url: absoluteUrl("/for-non-doctors"), priority: 0.9 },
    { url: absoluteUrl("/courses"), priority: 0.9 },
    ...courses.map((c) => ({ url: absoluteUrl(`/courses/${c.slug}`), priority: 0.9 })),
    { url: absoluteUrl("/about"), priority: 0.6 },
    { url: absoluteUrl("/contact"), priority: 0.7 },
  ];
}
