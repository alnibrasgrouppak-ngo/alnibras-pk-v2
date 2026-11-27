import type { Metadata } from "next";
import BlogPageContent from "@/components/pages/BlogPageContent";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageGraphJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = buildPageMetadata("ur", "blog");

export default function UrduBlogPage() {
  return (
    <>
      <JsonLd data={buildPageGraphJsonLd("ur", "blog")} />
      <BlogPageContent />
    </>
  );
}
