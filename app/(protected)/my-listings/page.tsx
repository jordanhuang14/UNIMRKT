"use client";

import { ListingGrid } from "@/components/listings/ListingGrid";
import { useListings } from "@/lib/hooks/useListings";
import { useAuth } from "@/lib/hooks/useAuth";

export default function MyListingsPage() {
  const { user } = useAuth();
  const { listings, loading } = useListings({ sellerId: user?.id ?? "" });

  return (
    <div className="p-6 max-w-6xl">
      <h1 className="text-2xl font-bold mb-6">My listings</h1>
      <ListingGrid listings={listings} isLoading={loading} />
    </div>
  );
}
