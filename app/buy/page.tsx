import { ListingRoute, listingMeta } from "@/components/ListingRoute";
export const generateMetadata = () => listingMeta("buy");
export default function Page() { return <ListingRoute mode="buy" />; }
