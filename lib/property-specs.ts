export type PropertySpecs = {
  bedrooms?: number | null;
  bathrooms?: number | null;
  lengthFt?: number | null;
  widthFt?: number | null;
  commercialUse?: string | null;
  floor?: string | null;
  frontageFt?: number | null;
  parkingSpaces?: number | null;
};

export const propertyTypes = ["House / Villa", "Flat / Apartment", "Plot / Land", "Commercial space"];

function propertyCategory(type: string) {
  if (/\b(plot|land)\b/i.test(type)) return "plot";
  if (/\b(commercial|shop|office|showroom|retail|warehouse|industrial)\b/i.test(type)) return "commercial";
  if (/\b(flat|apartment|house|villa|bungalow|penthouse|duplex|studio)\b/i.test(type)) return "residential";
  return "other";
}

type Field = {
  name: keyof PropertySpecs;
  label: string;
  unit?: string;
  min?: number;
  max?: number;
  step?: number | "any";
  placeholder?: string;
};

const plotFields: Field[] = [
  { name: "lengthFt", label: "Plot length", unit: "ft", min: 0.01, max: 1000000, step: "any" },
  { name: "widthFt", label: "Plot width", unit: "ft", min: 0.01, max: 1000000, step: "any" },
];
const residentialFields: Field[] = [
  { name: "bedrooms", label: "Configuration", min: 0, max: 30, placeholder: "e.g. 2 for 2 BHK" },
  { name: "bathrooms", label: "Bathrooms", min: 0, max: 30 },
];
const commercialFields: Field[] = [
  { name: "commercialUse", label: "Space type", placeholder: "e.g. Shop, office, showroom" },
  { name: "floor", label: "Floor", placeholder: "e.g. Ground floor" },
  { name: "frontageFt", label: "Frontage", unit: "ft", min: 0.01, max: 1000000, step: "any" },
  { name: "parkingSpaces", label: "Parking spaces", min: 0, max: 10000 },
];

export function propertySpecFields(type: string): readonly Field[] {
  const category = propertyCategory(type);
  if (category === "plot") return plotFields;
  if (category === "commercial") return commercialFields;
  if (category === "residential") return residentialFields;
  return [];
}

export function propertyFacts(type: string, size: string, specs: PropertySpecs = {}, title = "") {
  const category = propertyCategory(type);
  const area = /^\d[\d,]*(?:\.\d+)?$/.test(size.trim()) ? `${size.trim()} sq ft` : size;
  const facts = [{ label: category === "plot" ? "Plot area" : "Area", value: area, key: "area" }];
  for (const { name, label, unit } of propertySpecFields(type)) {
    const value = specs[name];
    if (name === "bedrooms") {
      const bhk = value ?? /\b(\d+)\s*BHK\b/i.exec(`${type} ${title}`)?.[1];
      if (bhk != null) facts.push({ label, value: Number(bhk) === 0 ? "Studio" : `${bhk} BHK`, key: name });
    } else if (value != null && value !== "") {
      facts.push({ label, value: unit ? `${value} ${unit}` : String(value), key: name });
    }
  }
  return facts;
}
