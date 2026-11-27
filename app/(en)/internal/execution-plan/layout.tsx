import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internal Execution Plan (Unlisted)",
  description:
    "Internal 90-day execution plan for Al Nibras Group covering Finance & Academy, ANG AI Edu, Shared Nibras AI, regulatory boundaries, and release controls.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function InternalExecutionPlanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
