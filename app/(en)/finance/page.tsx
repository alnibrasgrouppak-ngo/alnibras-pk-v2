import type { Metadata } from "next";
import FinancePageContent from "@/components/pages/FinancePageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("en", "finance");

export default function FinancePage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("en", "finance")} />
      <FinancePageContent />
    </>
  );
}
