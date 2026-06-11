import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  return [
    {
      url: `${base}/ar`,
      lastModified: new Date(),
      alternates: { languages: { ar: `${base}/ar`, en: `${base}/en` } },
    },
    {
      url: `${base}/en`,
      lastModified: new Date(),
      alternates: { languages: { ar: `${base}/ar`, en: `${base}/en` } },
    },
  ];
}
