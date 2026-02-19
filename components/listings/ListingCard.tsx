"use client";

import Link from "next/link";
import Image from "next/image";
import { Bookmark } from "lucide-react";
import type { Listing } from "@/types/listing";
import { formatPrice } from "@/lib/utils/formatting";

interface ListingCardProps {
  listing: Listing;
  isSaved?: boolean;
  onBookmarkClick?: (e: React.MouseEvent) => void;
}

function formatPriceForDisplay(price: number): { dollars: string; cents: string } {
  const formatted = formatPrice(price);
  const match = formatted.match(/\$?([\d,]+)(\.\d{2})?/);
  if (!match) return { dollars: String(price), cents: "" };
  return { dollars: match[1] ?? String(price), cents: match[2] ?? "" };
}

export function ListingCard({ listing, isSaved, onBookmarkClick }: ListingCardProps) {
  const imageUrl = listing.images?.[0];
  const { dollars, cents } = formatPriceForDisplay(listing.price);
  const isNew = listing.condition?.toLowerCase() === "new";
  const isLikeNew = listing.condition?.toLowerCase() === "like new";

  return (
    <Link href={`/listings/${listing.id}`}>
      <article className="group cursor-pointer">
        <div className="aspect-[3/4] relative bg-gray-100 rounded-sm overflow-hidden mb-3">
          {onBookmarkClick && (
            <button
              type="button"
              aria-label={isSaved ? "Unsave listing" : "Save listing"}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onBookmarkClick(e);
              }}
              className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-white/90 hover:bg-white shadow-md transition"
            >
              <Bookmark
                className={`w-5 h-5 ${isSaved ? "fill-brand-neon text-brand-neon" : "text-gray-500"}`}
                strokeWidth={2}
              />
            </button>
          )}
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={listing.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              unoptimized={imageUrl.startsWith("http")}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
              No image
            </div>
          )}
        </div>
        <div className="space-y-2">
          <p className="font-clash text-2xl font-bold text-brand-black">
            ${dollars}
            <span className="text-brand-neon">{cents}</span>
          </p>
          <h3 className="font-space font-semibold text-lg text-gray-900 truncate">
            {listing.title}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 border border-gray-200">
              {listing.category}
            </span>
            {isNew && (
              <span className="inline-flex items-center rounded-full border border-brand-neon bg-brand-neon/10 px-3 py-1 text-xs font-semibold text-success">
                {listing.condition}
              </span>
            )}
            {isLikeNew && (
              <span className="inline-flex items-center rounded-full border border-success bg-success/10 px-3 py-1 text-xs font-semibold text-success">
                {listing.condition}
              </span>
            )}
            {!isNew && !isLikeNew && (
              <span className="text-xs text-gray-500">{listing.condition}</span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
