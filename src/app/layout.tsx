import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyCta } from "@/components/layout/MobileStickyCta";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import { GlobalSiteSchema } from "@/components/seo/GlobalSiteSchema";
import { rootLayoutMetadata } from "@/lib/seo";
import "./globals.css";

const fraunces = localFont({
  src: "./fonts/fraunces.woff2",
  variable: "--font-fraunces",
  weight: "500 700",
  display: "swap",
});

const bricolage = localFont({
  src: "./fonts/bricolage.woff2",
  variable: "--font-bricolage",
  weight: "400 700",
  display: "swap",
});

const jakarta = localFont({
  src: "./fonts/jakarta.woff2",
  variable: "--font-jakarta",
  weight: "400 700",
  display: "swap",
});

export const metadata = rootLayoutMetadata();

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${bricolage.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <GlobalSiteSchema />
        <AnalyticsScripts />
        <Header />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <MobileStickyCta />
        <Footer />
      </body>
    </html>
  );
}
