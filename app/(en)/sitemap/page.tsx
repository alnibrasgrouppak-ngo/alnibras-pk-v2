import type { Metadata } from "next";
import SitemapPageContent from "@/components/pages/SitemapPageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("en", "sitemap");

export default function SitemapPage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("en", "sitemap")} />
      <SitemapPageContent />
    </>
  );
}
