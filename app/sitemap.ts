import type { MetadataRoute } from "next";
import {
  getPublicUrls,
  SITE_LAST_UPDATED,
  type PublicPageKey,
} from "@/lib/seo";

const PUBLIC_PAGES: Array<{
  key: PublicPageKey;
  changeFrequency: NonNullable<
    MetadataRoute.Sitemap[number]["changeFrequency"]
  >;
  priority: number;
}> = [
  { key: "home", changeFrequency: "weekly", priority: 1.0 },
  { key: "about", changeFrequency: "monthly", priority: 0.9 },
  { key: "verticals", changeFrequency: "monthly", priority: 0.9 },
  { key: "finance", changeFrequency: "weekly", priority: 0.9 },
  { key: "skills", changeFrequency: "monthly", priority: 0.8 },
  { key: "blog", changeFrequency: "weekly", priority: 0.8 },
  { key: "contact", changeFrequency: "monthly", priority: 0.8 },
  { key: "sitemap", changeFrequency: "monthly", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${SITE_LAST_UPDATED}T00:00:00.000Z`);
  const entries: MetadataRoute.Sitemap = [];

  for (const page of PUBLIC_PAGES) {
    const urls = getPublicUrls(page.key);
    const alternates = {
      languages: {
        en: urls.en,
        ur: urls.ur,
        "x-default": urls.xDefault,
      },
    };

    entries.push(
      {
        url: urls.en,
        lastModified,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates,
      },
      {
        url: urls.ur,
        lastModified,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates,
      }
    );
  }

  return entries;
}
