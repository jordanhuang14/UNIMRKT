"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useDebounce } from "./useDebounce";
import type { Listing } from "@/types/listing";

export function useListingSuggestions(query: string, limit = 6) {
  const debounced = useDebounce(query.trim(), 180);
  const [results, setResults] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (debounced.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    const client = createClient();
    const escaped = debounced.replace(/[%_]/g, (c) => `\\${c}`);

    client
      .from("listings")
      .select("*")
      .eq("status", "available")
      .or(
        `title.ilike.%${escaped}%,description.ilike.%${escaped}%,category.ilike.%${escaped}%`
      )
      .order("created_at", { ascending: false })
      .limit(limit)
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          setResults([]);
        } else {
          setResults((data as Listing[]) ?? []);
        }
      })
      .then(undefined, () => {
        if (!cancelled) setResults([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [debounced, limit]);

  return { results, loading, query: debounced };
}
