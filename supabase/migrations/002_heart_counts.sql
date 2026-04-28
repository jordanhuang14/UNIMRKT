-- Heart / favorite counts exposed publicly (aggregate only — never leaks who liked what).
-- This function is SECURITY DEFINER so it bypasses the row-level security on
-- public.favorites (which restricts non-owners from reading individual rows)
-- and returns ONLY aggregate counts for the listing IDs requested.

CREATE OR REPLACE FUNCTION public.get_listing_heart_counts(listing_ids UUID[])
RETURNS TABLE(listing_id UUID, heart_count BIGINT)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT f.listing_id, COUNT(*)::bigint AS heart_count
  FROM public.favorites f
  WHERE f.listing_id = ANY(listing_ids)
  GROUP BY f.listing_id;
$$;

-- Allow browser clients (anon + authenticated) to call it.
GRANT EXECUTE ON FUNCTION public.get_listing_heart_counts(UUID[]) TO anon, authenticated;

-- Convenience: single-listing variant (used on listing detail page).
CREATE OR REPLACE FUNCTION public.get_listing_heart_count(listing_id_in UUID)
RETURNS BIGINT
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COUNT(*)::bigint
  FROM public.favorites
  WHERE listing_id = listing_id_in;
$$;

GRANT EXECUTE ON FUNCTION public.get_listing_heart_count(UUID) TO anon, authenticated;
