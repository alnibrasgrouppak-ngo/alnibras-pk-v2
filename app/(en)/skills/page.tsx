import type { Metadata } from "next";
import SkillsPageContent from "@/components/pages/SkillsPageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("en", "skills");

export default function SkillsPage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("en", "skills")} />
      <SkillsPageContent />
    </>
  );
}
