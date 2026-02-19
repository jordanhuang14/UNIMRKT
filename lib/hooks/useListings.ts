"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Listing } from "@/types/listing";
import type { ListingFilters } from "@/types/listing";

export function useListings(filters: ListingFilters = {}, pageSize = 20) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const supabase = createClient();

  const fetchListings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let query = supabase
        .from("listings")
        .select("*")
        .eq("status", filters.status ?? "available")
        .order("created_at", { ascending: false })
        .limit(pageSize);

      if (filters.category) query = query.eq("category", filters.category);
      if (filters.condition) query = query.eq("condition", filters.condition);
      if (filters.minPrice != null) query = query.gte("price", filters.minPrice);
      if (filters.maxPrice != null) query = query.lte("price", filters.maxPrice);
      if (filters.sellerId) query = query.eq("seller_id", filters.sellerId);
      if (filters.search) query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);

      const { data, error: e } = await query;
      if (e) throw e;
      setListings((data as Listing[]) ?? []);
    } catch (e) {
      setError(e instanceof Error ? e : new Error("Failed to fetch listings"));
    } finally {
      setLoading(false);
    }
  }, [supabase, filters.category, filters.condition, filters.status, filters.minPrice, filters.maxPrice, filters.sellerId, filters.search, pageSize]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  return { listings, loading, error, refetch: fetchListings };
}
