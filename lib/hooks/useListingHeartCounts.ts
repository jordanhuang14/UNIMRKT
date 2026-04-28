"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";

export function useListingHeartCounts(listingIds: string[]) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const key = listingIds.join(",");

  useEffect(() => {
    if (!listingIds.length) {
      setCounts({});
      return;
    }
    let cancelled = false;
    setLoading(true);
    const client = createClient();

    (async () => {
      try {
        const { data, error } = await client.rpc("get_listing_heart_counts", {
          listing_ids: listingIds,
        });
        if (cancelled) return;
        const tally: Record<string, number> = {};
        for (const id of listingIds) tally[id] = 0;
        if (!error && Array.isArray(data)) {
          for (const row of data as { listing_id: string; heart_count: number }[]) {
            tally[row.listing_id] = Number(row.heart_count) || 0;
          }
        }
        setCounts(tally);
      } catch {
        if (!cancelled) setCounts({});
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const bump = useCallback((id: string, delta: number) => {
    setCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) + delta),
    }));
  }, []);

  return { counts, loading, bump };
}
