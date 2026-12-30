import { notFound } from "next/navigation";
import { ListingSearchPage } from "./ListingSearchPage";
import { PageGraph } from "./StructuredData";
import { listings } from "@/lib/public-listings";
import { cities, isPlaceholder, pageMeta } from "@/lib/seo";

export type CityParams = { params: Promise<{city:string}> };
export function cityName(slug:string) {
  return cities.find(name => name.toLowerCase() === slug) ?? notFound();
}

export async function listingMeta(mode:"buy"|"rent", city?:string) {
  const place = city ?? "Ghazipur, Varanasi & Lucknow";
  const purpose = mode === "buy" ? "Sale" : "Rent";
  const path = "/" + mode + (city ? "/" + city.toLowerCase() : "");
  const data = await listings(mode,city);
  return {
    ...pageMeta(path, "Property for " + purpose + " in " + place + " | Reyalo Estate",
      "Browse properties for " + purpose.toLowerCase() + " in " + place + ". Compare prices, sizes and localities, view photos and request a site visit."),
    ...(city && !data?.items.some(p => !isPlaceholder(p.locality)) && {robots:{index:false}}),
  };
}

export async function ListingRoute({ mode, city }: { mode:"buy"|"rent"; city?:string }) {
  const data = await listings(mode,city);
  const path = "/" + mode + (city ? "/" + city.toLowerCase() : "");
  const name = mode === "buy" ? "Buy property" : "Rent property";
  return <>
    <link rel="preload" as="image" fetchPriority="high" href={mode === "rent" ? "/images/rent-banner.webp" : "/images/buy-banner.webp"} />
    <PageGraph path={path} name={city ? name + " in " + city : name} type="CollectionPage"
      parent={city ? ["/"+mode,name] : undefined} items={data?.items} />
    <ListingSearchPage key={path} mode={mode} initial={data} initialCity={city} />
  </>;
}
