"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { ListingFilters } from "@/components/listings/ListingFilters";
import { ListingSearchBox } from "@/components/listings/ListingSearchBox";
import { useListings } from "@/lib/hooks/useListings";
import type { ListingFilters as ListingFiltersType } from "@/types/listing";

export default function ListingsPage() {
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<ListingFiltersType>(() => ({
    category: searchParams.get("category") ?? undefined,
    search: searchParams.get("search") ?? undefined,
  }));

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: searchParams.get("category") ?? undefined,
      search: searchParams.get("search") ?? undefined,
    }));
  }, [searchParams]);

  const { listings, loading } = useListings(filters);
  const activeQuery = filters.search?.trim() ?? "";
  const activeCategory = filters.category ?? "";

  const emptyMessage = (() => {
    if (activeQuery) return `No listings match “${activeQuery}”. Try a different keyword or category.`;
    if (activeCategory) return `No listings in “${activeCategory}” yet.`;
    return "No listings yet. Be the first to sell something!";
  })();

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="font-clash text-3xl md:text-4xl font-bold tracking-tight text-brand-black mb-4">
          Browse listings
        </h1>
        <ListingSearchBox
          variant="light"
          size="lg"
          placeholder="Search for textbooks, tech, furniture..."
          initialValue={activeQuery}
          className="max-w-2xl"
        />
        {(activeQuery || activeCategory) && (
          <p className="mt-3 font-space text-sm text-gray-600">
            {activeQuery && (
              <>Showing results for <span className="font-semibold text-brand-black">&ldquo;{activeQuery}&rdquo;</span></>
            )}
            {activeQuery && activeCategory && " in "}
            {activeCategory && (
              <span className="font-semibold text-brand-black">{activeCategory}</span>
            )}
          </p>
        )}
      </div>

      <div className="flex gap-6">
        <ListingFilters filters={filters} onChange={setFilters} />
        <div className="flex-1 min-w-0">
          <ListingGrid
            listings={listings}
            isLoading={loading}
            emptyMessage={emptyMessage}
          />
        </div>
      </div>
    </div>
  );
}
