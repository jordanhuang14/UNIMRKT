"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import type { Listing } from "@/types/listing";
import { ListingCard } from "./ListingCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/lib/hooks/useAuth";
import { useSavedListings } from "@/lib/hooks/useSavedListings";
import { useListingHeartCounts } from "@/lib/hooks/useListingHeartCounts";

interface ListingGridProps {
  listings: Listing[];
  isLoading?: boolean;
  emptyMessage?: string;
}

export function ListingGrid({
  listings,
  isLoading = false,
  emptyMessage = "No listings yet. Be the first to sell something!",
}: ListingGridProps) {
  const router = useRouter();
  const { user } = useAuth();
  const { isSaved, add, remove } = useSavedListings(user?.id);

  const listingIds = useMemo(() => listings.map((l) => l.id), [listings]);
  const { counts, bump } = useListingHeartCounts(listingIds);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} variant="rectangle" width="100%" height={280} />
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 font-space">
        {emptyMessage}
      </div>
    );
  }

  const handleHeart = async (listing: Listing) => {
    if (!user) {
      router.push(`/login?redirectTo=/listings/${listing.id}`);
      return;
    }
    if (listing.seller_id === user.id) return;

    const currentlyHearted = isSaved(listing.id);
    bump(listing.id, currentlyHearted ? -1 : 1);
    const ok = currentlyHearted
      ? await remove(listing.id)
      : await add(listing.id);
    if (!ok) {
      bump(listing.id, currentlyHearted ? 1 : -1);
      toast.error("Couldn't update favorite. Try again.");
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {listings.map((listing) => {
        const isOwner = !!user && user.id === listing.seller_id;
        return (
          <ListingCard
            key={listing.id}
            listing={listing}
            isHearted={!isOwner && isSaved(listing.id)}
            heartCount={counts[listing.id] ?? 0}
            canHeart={!isOwner}
            onHeartClick={() => handleHeart(listing)}
          />
        );
      })}
    </div>
  );
}
