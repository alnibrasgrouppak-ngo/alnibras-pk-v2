import type { Metadata } from "next";
import FinancePageContent from "@/components/pages/FinancePageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("ur", "finance");

export default function UrduFinancePage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("ur", "finance")} />
      <FinancePageContent />
    </>
  );
}
