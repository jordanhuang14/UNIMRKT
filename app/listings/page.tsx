"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { ListingFilters } from "@/components/listings/ListingFilters";
import { useListings } from "@/lib/hooks/useListings";
import type { ListingFilters as ListingFiltersType } from "@/types/listing";

export default function ListingsPage() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<ListingFiltersType>({
    category: searchParams.get("category") ?? undefined,
    search: searchParams.get("search") ?? undefined,
  });
  const { listings, loading } = useListings(filters);

  return (
    <div className="p-6 max-w-7xl mx-auto flex gap-6">
      <ListingFilters filters={filters} onChange={setFilters} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold mb-6">Browse listings</h1>
        <ListingGrid listings={listings} isLoading={loading} />
      </div>
    </div>
  );
}
