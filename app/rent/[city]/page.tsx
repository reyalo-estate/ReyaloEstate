import { ListingRoute, listingMeta, cityName, type CityParams } from "@/components/ListingRoute";
export async function generateMetadata({params}:CityParams) { return listingMeta("rent",cityName((await params).city)); }
export default async function Page({params}:CityParams) {
  return <ListingRoute mode="rent" city={cityName((await params).city)} />;
}
