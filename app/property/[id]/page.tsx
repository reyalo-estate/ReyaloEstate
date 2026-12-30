import { notFound } from "next/navigation";
import { PropertyDetails } from "@/components/PropertyDetails";
import { PageGraph } from "@/components/StructuredData";
import { listing } from "@/lib/public-listings";
import { absolute, isPlaceholder, pageMeta } from "@/lib/seo";
import { formatPrice } from "@/lib/format-price";

type Props = {params: Promise<{id:string}>};
export async function generateMetadata({ params }: Props) {
  const p = await listing((await params).id);
  if (!p || p._id.startsWith("demo-") || isPlaceholder(p.locality)) return { title:p?.title ?? "Property unavailable", robots:{index:false} };
  const rent = p.listingType === "rent";
  const location = p.locality.toLowerCase().endsWith(p.city.toLowerCase()) ? p.locality : p.locality + ", " + p.city;
  const kind = p.propertyType.split(" / ")[0];
  const name = p.title === p.propertyType + " in " + p.locality ? kind : p.title;
  const title = name + (rent ? " for Rent in " : " for Sale in ") + location + " | " + (p.referenceCode || p._id.slice(-8)) + " | Reyalo Estate";
  const summary = [p.propertyType + " for " + (rent ? "rent" : "sale") + " in " + location, p.size,
    formatPrice(p.expectedPrice,rent), p.amenities?.slice(0,3).join(", ")].filter(Boolean).join(" · ");
  return pageMeta("/property/"+p._id,title,summary,p.images?.[0]?.url);
}

export default async function PropertyPage({ params }: Props) {
  const p = await listing((await params).id);
  if (!p) notFound();
  const rent = p.listingType === "rent";
  const kind = /flat|apartment/i.test(p.propertyType) ? "Apartment" : /house|villa/i.test(p.propertyType) ? "House" : "Place";
  return <>
    {!p._id.startsWith("demo-") && !isPlaceholder(p.locality) && <PageGraph path={"/property/"+p._id} type="RealEstateListing" name={p.title}
      parent={rent ? ["/rent","Rent property"] : ["/buy","Buy property"]}
      extra={{
        description:p.description || undefined, identifier:p.referenceCode,
        image:p.images?.map(i => ({"@type":"ImageObject",contentUrl:absolute(i.url)})),
        mainEntity:{"@type":kind, name:p.title, address:{"@type":"PostalAddress",
          addressLocality:p.city,addressRegion:"Uttar Pradesh",addressCountry:"IN"},
          ...(kind !== "Place" && {numberOfBedrooms:p.bedrooms,numberOfBathroomsTotal:p.bathrooms})},
        offers:{"@type":"Offer",price:p.expectedPrice,priceCurrency:"INR",
          businessFunction: "http://purl.org/goodrelations/v1#" + (rent ? "LeaseOut" : "Sell"),
          ...(rent && {priceSpecification:{"@type":"UnitPriceSpecification",price:p.expectedPrice,priceCurrency:"INR",unitCode:"MON"}})}
      }} />}
    <PropertyDetails key={p._id} property={p} />
  </>;
}
