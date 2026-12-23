import type { Metadata } from "next";
import { RouteSignal } from "@/components/layout/route-signal";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { seoConfig } from "@/lib/seo";
import "./globals.css";
import "./channel-backgrounds.css";
import "./beacon.css";
import "@/components/layout/route-window.css";

export const metadata: Metadata = {
  metadataBase: seoConfig.siteUrl ? new URL(seoConfig.siteUrl) : null,
  title: {
    default: seoConfig.defaultTitle,
    template: "%s | Francesca Digital",
  },
  description: seoConfig.description,
  applicationName: seoConfig.siteName,
  creator: seoConfig.creator,
  publisher: seoConfig.creator,
  category: seoConfig.category,
  keywords: [...seoConfig.keywords],
  robots: { index: Boolean(seoConfig.siteUrl), follow: true },
  formatDetection: { email: false, address: false, telephone: false },
};

// Apply saved preferences before first paint, even on a direct project URL.
const initTheme = `try { const t = localStorage.getItem('fd-theme'); if (/^[0-3]$/.test(t)) document.documentElement.dataset.theme=t } catch {}`;
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={seoConfig.language}
      data-theme="0"
      data-background="light"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <a className="skip" href="#main">
          К содержанию
        </a>
        <RouteSignal>
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            <div className="channel-atmosphere" aria-hidden="true" />
            {children}
          </main>
          <SiteFooter />
        </RouteSignal>
      </body>
    </html>
  );
}
