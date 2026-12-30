import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider, ScrollProgress } from "@/components/motion";
import { LanguageProvider } from "@/components/LanguageProvider";
import { LeadPopup } from "@/components/LeadPopup";
import { SiteContentProvider } from "@/components/SiteContentProvider";
import { StructuredData } from "@/components/StructuredData";
import { absolute, cities, origin } from "@/lib/seo";
import { siteContent } from "@/lib/public-listings";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "Reyalo Estate",
  icons: { icon: "/logo.webp" },
  robots: { googleBot: { "max-image-preview": "large" } },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const content = await siteContent();
  const agency = origin + "/#agency";
  return <html lang="en-IN"><body>
    {content && <StructuredData data={{ "@graph": [
      { "@type":"RealEstateAgent", "@id":agency, name:content.brandName, url:origin,
        logo:absolute(content.logoUrl || "/logo.webp"), telephone:content.contactPhone, email:content.contactEmail,
        areaServed:cities.map(name => ({"@type":"City",name,containedInPlace:{"@type":"State", name:"Uttar Pradesh"}})) },
      { "@type":"WebSite", "@id":origin + "/#website", url:origin, name:content.brandName, publisher:{"@id":agency}, inLanguage:"en-IN" },
    ] }} />}
    <SiteContentProvider initial={content}><LanguageProvider><MotionProvider><ScrollProgress />{children}<LeadPopup /></MotionProvider></LanguageProvider></SiteContentProvider>
  </body></html>;
}
