import { ListingGrid } from "@/components/listings/ListingGrid";

export default function FavoritesPage() {
  return (
    <div className="p-6 max-w-6xl">
      <h1 className="text-2xl font-bold mb-6">Favorites</h1>
      <ListingGrid listings={[]} isLoading={false} />
    </div>
  );
}
