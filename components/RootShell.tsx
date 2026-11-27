import { Suspense } from "react";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeContext";
import { I18nProvider } from "@/components/I18nContext";
import { fontVariableClasses } from "@/lib/fonts";
import type { SiteLocale } from "@/lib/seo";
import { buildRootGraphJsonLd } from "@/lib/seo-schema";

export default function RootShell({
  locale,
  children,
}: {
  locale: SiteLocale;
  children: React.ReactNode;
}) {
  const isUr = locale === "ur";
  const rootGraph = buildRootGraphJsonLd(locale);

  return (
    <html
      lang={locale}
      dir={isUr ? "rtl" : "ltr"}
      translate="no"
      data-scroll-behavior="smooth"
      className={`dark notranslate h-full antialiased ${fontVariableClasses}`}
    >
      <body className="min-h-screen min-h-[100dvh] flex flex-col bg-[#050D1A] text-white font-body selection:bg-[#5A9BD5]/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootGraph) }}
        />
        <a href="#main-content" className="skip-link">
          {isUr ? "مرکزی مواد پر جائیں" : "Skip to main content"}
        </a>
        <Suspense fallback={null}>
          <I18nProvider initialLocale={locale}>
            <ThemeProvider>
              <Navbar />
              <main id="main-content" className="flex-grow">
                {children}
              </main>
              <Footer />
            </ThemeProvider>
          </I18nProvider>
        </Suspense>
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID &&
          !process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID.includes("XXXX") && (
            <>
              <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
                strategy="afterInteractive"
              />
              <Script id="google-analytics" strategy="afterInteractive">
                {`
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
                `}
              </Script>
            </>
          )}
      </body>
    </html>
  );
}
