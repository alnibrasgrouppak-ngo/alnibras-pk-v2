import type { Metadata } from "next";
import SitemapPageContent from "@/components/pages/SitemapPageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("ur", "sitemap");

export default function UrduSitemapPage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("ur", "sitemap")} />
      <SitemapPageContent />
    </>
  );
}
