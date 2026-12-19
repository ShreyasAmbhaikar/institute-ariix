import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#FAF5FB",
    theme_color: "#611466",
    icons: [{ src: "/icon.png", sizes: "128x128", type: "image/png" }],
  };
}
