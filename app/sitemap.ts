import type { MetadataRoute } from "next";
import { absolute, isPlaceholder } from "@/lib/seo";
import { connectToDatabase } from "@/lib/db";
import { Property } from "@/models/Property";

export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connectToDatabase();
  const approved = await Property.find({status:"approved"}).select("updatedAt listingType city locality images.url").lean();
  const rows = approved.filter(p => !isPlaceholder(p.locality));
  const paths = new Set(["/", "/buy", "/rent", "/about-us", "/services", "/contact", "/privacy-policy", "/terms-and-conditions", "/property-disclaimer"]);
  for (const p of rows) paths.add("/" + (p.listingType === "rent" ? "rent" : "buy") + "/" + p.city.toLowerCase());
  return [
    ...Array.from(paths, path => ({url:absolute(path)})),
    ...rows.map(p => ({url:absolute("/property/"+p._id), lastModified:p.updatedAt,
      images:p.images?.map((image: {url:string}) => absolute(image.url)) })),
  ];
}
