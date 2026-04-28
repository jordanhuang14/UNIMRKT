"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";

export function useSavedListings(userId: string | undefined) {
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(!!userId);
  useEffect(() => {
    if (!userId) {
      setSavedIds(new Set());
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    const client = createClient();

    (async () => {
      try {
        const { data, error } = await client
          .from("favorites")
          .select("listing_id")
          .eq("user_id", userId);
        if (cancelled) return;
        if (error) {
          setSavedIds(new Set());
          return;
        }
        setSavedIds(new Set((data ?? []).map((r) => r.listing_id)));
      } catch {
        if (!cancelled) setSavedIds(new Set());
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const add = useCallback(async (listingId: string) => {
    if (!userId) return false;
    const client = createClient();
    const { error } = await client.from("favorites").insert({ user_id: userId, listing_id: listingId });
    if (error) return false;
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.add(listingId);
      return next;
    });
    return true;
  }, [userId]);

  const remove = useCallback(async (listingId: string) => {
    if (!userId) return false;
    const client = createClient();
    const { error } = await client.from("favorites").delete().eq("user_id", userId).eq("listing_id", listingId);
    if (error) return false;
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.delete(listingId);
      return next;
    });
    return true;
  }, [userId]);

  const toggle = useCallback(
    async (listingId: string) => {
      if (!userId) return false;
      const isSaved = savedIds.has(listingId);
      return isSaved ? remove(listingId) : add(listingId);
    },
    [userId, savedIds, add, remove]
  );

  const isSaved = useCallback((listingId: string) => savedIds.has(listingId), [savedIds]);

  return { savedIds: Array.from(savedIds), isSaved, add, remove, toggle, loading };
}
