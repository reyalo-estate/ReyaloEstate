import Home from "@/components/Home";
import { PageGraph } from "@/components/StructuredData";
import { listings, siteContent } from "@/lib/public-listings";
import { pageMeta } from "@/lib/seo";
export async function generateMetadata() {
  const content = await siteContent();
  return pageMeta("/", "Property in Ghazipur, Varanasi & Lucknow | Reyalo Estate",
    "Buy, sell or rent homes, plots and commercial spaces in Ghazipur, Varanasi and Lucknow. Explore prices, photos and arrange a site visit with Reyalo Estate.", content?.heroImage);
}

export default async function Page() {
  const [data, content] = await Promise.all([listings(), siteContent()]);
  return <>
    {content?.heroImage && <link rel="preload" as="image" fetchPriority="high" href={content.heroImage} />}
    <PageGraph path="/" name="Reyalo Estate" items={data?.items.filter(p => p.listingType === "sell")} />
    <Home initial={data?.items} />
  </>;
}
