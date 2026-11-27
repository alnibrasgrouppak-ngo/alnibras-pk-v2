import type { Metadata, Viewport } from "next";
import "../globals.css";
import RootShell from "@/components/RootShell";
import { buildRootMetadata, sharedViewport } from "@/lib/seo";

export const metadata: Metadata = buildRootMetadata("en");
export const viewport: Viewport = sharedViewport;

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootShell locale="en">{children}</RootShell>;
}
