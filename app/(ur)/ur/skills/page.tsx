import type { Metadata } from "next";
import SkillsPageContent from "@/components/pages/SkillsPageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("ur", "skills");

export default function UrduSkillsPage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("ur", "skills")} />
      <SkillsPageContent />
    </>
  );
}
