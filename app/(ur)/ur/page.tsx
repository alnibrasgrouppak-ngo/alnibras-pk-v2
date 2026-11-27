import type { Metadata } from "next";
import HomePageContent from "@/components/pages/HomePageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("ur", "home");

export default function UrduHomePage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("ur", "home")} />
      <HomePageContent />
    </>
  );
}
