import { ListingRoute, listingMeta } from "@/components/ListingRoute";
export const generateMetadata = () => listingMeta("rent");
export default function Page() { return <ListingRoute mode="rent" />; }
