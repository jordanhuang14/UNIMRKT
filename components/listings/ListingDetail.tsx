"use client";

import type { Listing } from "@/types/listing";
import { formatPrice, formatRelativeTime } from "@/lib/utils/formatting";
import { ImageGallery } from "./ImageGallery";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Heart, Star, ChevronRight } from "lucide-react";
import { useAuth } from "@/lib/hooks/useAuth";
import { useSavedListings } from "@/lib/hooks/useSavedListings";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export interface ListingDetailSeller {
  id: string;
  fullName: string;
  rating: number;
  avatarUrl?: string | null;
}

interface ListingDetailProps {
  listing: Listing;
  isOwner?: boolean;
  seller?: ListingDetailSeller | null;
  heartCount?: number;
}

export function ListingDetail({ listing, isOwner, seller, heartCount = 0 }: ListingDetailProps) {
  const { user } = useAuth();
  const router = useRouter();
  const { isSaved, add, remove } = useSavedListings(user?.id);
  const [localCount, setLocalCount] = useState(heartCount);
  const hearted = isSaved(listing.id);
  const listedAgo = formatRelativeTime(listing.created_at);

  const handleHeart = async () => {
    if (!user) {
      router.push(`/login?redirectTo=/listings/${listing.id}`);
      return;
    }
    if (isOwner) return;
    const wasHearted = hearted;
    setLocalCount((c) => Math.max(0, c + (wasHearted ? -1 : 1)));
    const ok = wasHearted ? await remove(listing.id) : await add(listing.id);
    if (!ok) {
      setLocalCount((c) => Math.max(0, c + (wasHearted ? 1 : -1)));
      toast.error("Couldn't update favorite. Try again.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-[1.15fr_1fr] gap-8 md:gap-10">
        <div className="rounded-none overflow-hidden min-w-0">
          <ImageGallery images={listing.images ?? []} title={listing.title} />
        </div>
        <div className="min-w-0 flex flex-col">
          <nav className="flex items-center gap-1 text-sm text-gray-500 mb-2">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            <ChevronRight className="w-4 h-4 shrink-0" />
            <Link href={`/listings?category=${encodeURIComponent(listing.category)}`} className="hover:text-gray-700 truncate">
              {listing.category}
            </Link>
            <ChevronRight className="w-4 h-4 shrink-0" />
            <span className="truncate text-gray-400">{listing.title}</span>
          </nav>

          {localCount > 0 && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-rose-50 text-rose-700 text-sm font-medium mb-3 w-fit">
              <Heart className="w-4 h-4 fill-rose-500 text-rose-500" strokeWidth={2} />
              <span>
                {localCount === 1 ? "1 person liked this" : `${localCount} people liked this`}
              </span>
            </div>
          )}

          <div className="flex items-start justify-between gap-4">
            <h1 className="font-space text-2xl font-bold text-brand-black">{listing.title}</h1>
            {!isOwner && (
              <button
                type="button"
                onClick={handleHeart}
                aria-label={hearted ? "Unlike listing" : "Like listing"}
                aria-pressed={hearted}
                className="flex flex-col items-center gap-0.5 p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition shrink-0"
              >
                <Heart
                  className={`w-6 h-6 transition ${
                    hearted ? "fill-rose-500 text-rose-500" : "text-gray-500"
                  }`}
                  strokeWidth={2}
                />
                <span className="text-[11px] font-space font-semibold text-gray-700 tabular-nums min-w-[1.25rem] text-center">
                  {localCount}
                </span>
              </button>
            )}
          </div>

          <p className="font-clash text-2xl font-bold text-brand-black mt-1">
            {formatPrice(listing.price)}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            {listing.category} • {listing.condition}
          </p>

          {!isOwner && user && (
            <div className="mt-5 space-y-3">
              <Link
                href={`/listings/${listing.id}/buy`}
                className="flex items-center justify-center w-full px-6 py-3 text-lg rounded-lg bg-gray-900 text-white font-space font-medium hover:bg-gray-800 transition"
              >
                Buy now
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href={`/messages?listing=${listing.id}`}
                  className="flex items-center justify-center w-full px-6 py-3 text-lg rounded-lg border-2 border-gray-900 text-gray-900 font-space font-medium hover:bg-gray-100 transition"
                >
                  Message seller
                </Link>
                <button
                  type="button"
                  onClick={handleHeart}
                  className="w-full py-2.5 px-4 rounded-lg border-2 border-gray-900 font-space font-medium text-gray-900 hover:bg-gray-100 transition inline-flex items-center justify-center gap-2"
                >
                  <Heart
                    className={`w-4 h-4 ${hearted ? "fill-rose-500 text-rose-500" : ""}`}
                    strokeWidth={2}
                  />
                  {hearted ? "Favorited" : "Add to favorites"}
                </button>
              </div>
            </div>
          )}

          <p className="mt-5 text-gray-700 whitespace-pre-wrap text-[15px] leading-relaxed">
            {listing.description}
          </p>
          {listing.location && (
            <p className="mt-2 text-sm text-gray-500">Location: {listing.location}</p>
          )}

          <p className="mt-4 text-xs text-gray-400 uppercase tracking-wider">
            Listed {listedAgo}
          </p>

          {seller && (
            <Link
              href={`/users/${seller.id}`}
              className="mt-4 flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
            >
              {seller.avatarUrl ? (
                <img
                  src={seller.avatarUrl}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-semibold">
                  {(seller.fullName || "?").slice(0, 1).toUpperCase()}
                </div>
              )}
              <div>
                <p className="font-medium text-gray-900">{seller.fullName || "Seller"}</p>
                <p className="flex items-center gap-1 text-sm text-gray-600">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{seller.rating > 0 ? seller.rating.toFixed(1) : "—"} rating</span>
                </p>
              </div>
            </Link>
          )}

          {isOwner && (
            <Link href={`/listings/${listing.id}/edit`} className="inline-block mt-6">
              <Button variant="outline">Edit listing</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
