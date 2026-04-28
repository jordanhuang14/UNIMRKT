import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Heart } from "lucide-react";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { Button } from "@/components/ui/Button";
import type { Listing } from "@/types/listing";

export default async function FavoritesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirectTo=/favorites");

  const { data: favoriteRows } = await supabase
    .from("favorites")
    .select("listing_id, created_at, listings(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const listings: Listing[] = (favoriteRows ?? [])
    .map((row: { listings: Listing | Listing[] | null }) =>
      Array.isArray(row.listings) ? row.listings[0] : row.listings
    )
    .filter((l): l is Listing => !!l);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-space uppercase tracking-[0.25em] text-gray-500 mb-2">
          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
          Your favorites
        </span>
        <h1 className="font-clash text-3xl md:text-4xl font-bold tracking-tight text-brand-black">
          Favorites
        </h1>
        <p className="font-space text-gray-600 mt-2">
          {listings.length === 0
            ? "Tap the heart on any listing to save it here."
            : `${listings.length} ${listings.length === 1 ? "listing" : "listings"} you've hearted.`}
        </p>
      </div>

      {listings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 p-12 text-center">
          <Heart className="w-10 h-10 mx-auto text-gray-300 mb-4" />
          <p className="font-space text-gray-600 mb-6">
          You haven&apos;t hearted anything yet. Start browsing and save the listings that catch your eye.
          </p>
          <Link href="/listings">
            <Button variant="primary">Browse listings</Button>
          </Link>
        </div>
      ) : (
        <ListingGrid listings={listings} isLoading={false} />
      )}
    </div>
  );
}
