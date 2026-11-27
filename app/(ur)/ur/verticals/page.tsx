import type { Metadata } from "next";
import VerticalsPageContent from "@/components/pages/VerticalsPageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("ur", "verticals");

export default function UrduVerticalsPage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("ur", "verticals")} />
      <VerticalsPageContent />
    </>
  );
}
