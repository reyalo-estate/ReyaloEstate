import { cache } from "react";
import { connectToDatabase } from "./db";
import { Property } from "@/models/Property";
import { demoProperties, type PropertyRecord } from "./demo-properties";
import { SiteContent } from "@/models/SiteContent";
import { defaultSiteContent } from "./site-content";

const fields = "title listingType propertyType city locality expectedPrice size bedrooms bathrooms lengthFt widthFt commercialUse floor frontageFt parkingSpaces description amenities images.url videos.url featured referenceCode";
export const listings = cache(async (mode?: "buy" | "rent", city?: string) => {
  try {
    await connectToDatabase();
    const filter = { status: "approved", ...(mode && { listingType: mode === "buy" ? "sell" : "rent" }), ...(city && {city}) };
    const rows = await Property.find(filter).select(fields).sort({createdAt:-1}).limit(31).lean();
    return { items: JSON.parse(JSON.stringify(rows.slice(0,30))) as PropertyRecord[], more: rows.length > 30 };
  } catch {
    console.error("Public listing query unavailable");
    return null;
  }
});

export const listing = cache(async (id: string): Promise<PropertyRecord | null> => {
  if (!/^[a-f\d]{24}$/i.test(id)) return demoProperties.find(p => p._id === id) ?? null;
  await connectToDatabase();
  const row = await Property.findOne({_id:id, status:"approved"}).select(fields).lean();
  return JSON.parse(JSON.stringify(row));
});

export const siteContent = cache(async () => {
  try {
    await connectToDatabase();
    const row = await SiteContent.findOne({key:"main"}).select(Object.keys(defaultSiteContent).join(" ") + " -_id").lean();
    return { ...defaultSiteContent,
      contactPhone: process.env.CONTACT_PHONE || defaultSiteContent.contactPhone,
      whatsappPhone: process.env.WHATSAPP_PHONE || defaultSiteContent.whatsappPhone,
      contactEmail: process.env.CONTACT_EMAIL || defaultSiteContent.contactEmail, ...row };
  } catch { return null; }
});
