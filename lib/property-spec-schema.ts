import { z } from "zod";

function optionalNumber(schema: z.ZodNumber) {
  return z.preprocess(
    (value) => typeof value === "string" ? (value.trim() ? Number(value) : undefined) : value,
    schema.nullable().optional(),
  );
}

export const propertySpecShape = {
  bedrooms: optionalNumber(z.number().int().min(0).max(30)),
  bathrooms: optionalNumber(z.number().int().min(0).max(30)),
  lengthFt: optionalNumber(z.number().min(0.01).max(1000000)),
  widthFt: optionalNumber(z.number().min(0.01).max(1000000)),
  commercialUse: z.string().trim().max(80).nullable().optional(),
  floor: z.string().trim().max(80).nullable().optional(),
  frontageFt: optionalNumber(z.number().min(0.01).max(1000000)),
  parkingSpaces: optionalNumber(z.number().int().min(0).max(10000)),
};
