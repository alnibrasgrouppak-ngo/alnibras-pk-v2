import type { Metadata } from "next";
import AboutPageContent from "@/components/pages/AboutPageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("ur", "about");

export default function UrduAboutPage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("ur", "about")} />
      <AboutPageContent />
    </>
  );
}
