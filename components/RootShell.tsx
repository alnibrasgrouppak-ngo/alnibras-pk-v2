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
      data-scroll-behavior="smooth"
      className={`dark h-full antialiased ${fontVariableClasses}`}
    >
      <head>
        <meta name="geo.region" content="PK-PB" />
        <meta name="geo.placename" content="Lahore" />
        <meta name="geo.position" content="31.5204;74.3587" />
        <meta name="ICBM" content="31.5204, 74.3587" />
        <meta name="theme-color" content="#050D1A" />
        <meta name="msapplication-TileColor" content="#050D1A" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt Canonical Brief" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootGraph) }}
        />
      </head>
      <body className="min-h-screen min-h-[100dvh] flex flex-col bg-[#050D1A] text-white font-body selection:bg-[#5A9BD5]/30 selection:text-white">
        <a href="#main-content" className="skip-link">
          {isUr ? "مرکزی مواد پر جائیں" : "Skip to main content"}
        </a>
        <I18nProvider initialLocale={locale}>
          <ThemeProvider>
            <Navbar />
            <main id="main-content" className="flex-grow">
              {children}
            </main>
            <Footer />
          </ThemeProvider>
        </I18nProvider>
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
