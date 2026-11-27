import type { Metadata } from "next";
import ContactPageContent from "@/components/pages/ContactPageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("en", "contact");

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("en", "contact")} />
      <ContactPageContent />
    </>
  );
}
