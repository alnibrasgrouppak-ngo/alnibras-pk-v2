import type { Metadata } from "next";
import ContactPageContent from "@/components/pages/ContactPageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("ur", "contact");

export default function UrduContactPage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("ur", "contact")} />
      <ContactPageContent />
    </>
  );
}
