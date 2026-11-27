import type { Metadata } from "next";
import VerticalsPageContent from "@/components/pages/VerticalsPageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("en", "verticals");

export default function VerticalsPage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("en", "verticals")} />
      <VerticalsPageContent />
    </>
  );
}
