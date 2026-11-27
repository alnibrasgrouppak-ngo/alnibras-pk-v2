import type { Metadata } from "next";
import AboutPageContent from "@/components/pages/AboutPageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("en", "about");

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("en", "about")} />
      <AboutPageContent />
    </>
  );
}
