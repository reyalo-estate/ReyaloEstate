import { ListingRoute, listingMeta, cityName, type CityParams } from "@/components/ListingRoute";
export async function generateMetadata({params}:CityParams) { return listingMeta("buy",cityName((await params).city)); }
export default async function Page({params}:CityParams) {
  return <ListingRoute mode="buy" city={cityName((await params).city)} />;
}
