import type { Metadata } from "next";
export const origin = "https://www.reyaloestate.in";
export const cities = ["Ghazipur", "Varanasi", "Lucknow"];
export const absolute = (path: string) => new URL(path, origin).href;

export function pageMeta(path: string, title: string, description: string, image = "/images/hero.webp"): Metadata {
  const images = [absolute(image)];
  return {
    title, description, alternates: { canonical: absolute(path) },
    openGraph: { type: "website", siteName: "Reyalo Estate", locale: "en_IN", title, description, url: absolute(path), images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

// Keep obvious placeholder localities out of search without hiding the cards.
export function isPlaceholder(locality: string) {
  return /^(xyz|ggg|test|dummy)$/i.test(locality.trim());
}
