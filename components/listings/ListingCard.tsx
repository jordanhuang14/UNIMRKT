"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import type { Listing } from "@/types/listing";
import { formatPrice } from "@/lib/utils/formatting";

interface ListingCardProps {
  listing: Listing;
  isHearted?: boolean;
  heartCount?: number;
  canHeart?: boolean;
  onHeartClick?: () => void;
}

function formatPriceForDisplay(price: number): { dollars: string; cents: string } {
  const formatted = formatPrice(price);
  const match = formatted.match(/\$?([\d,]+)(\.\d{2})?/);
  if (!match) return { dollars: String(price), cents: "" };
  return { dollars: match[1] ?? String(price), cents: match[2] ?? "" };
}

export function ListingCard({
  listing,
  isHearted = false,
  heartCount = 0,
  canHeart = true,
  onHeartClick,
}: ListingCardProps) {
  const imageUrl = listing.images?.[0];
  const { dollars, cents } = formatPriceForDisplay(listing.price);
  const isNew = listing.condition?.toLowerCase() === "new";
  const isLikeNew = listing.condition?.toLowerCase() === "like new";

  return (
    <Link href={`/listings/${listing.id}`}>
      <article className="group cursor-pointer">
        <div className="aspect-[3/4] relative bg-gray-100 rounded-sm overflow-hidden mb-3">
          <div className="absolute top-2 right-2 z-10 flex flex-col items-center gap-0.5">
            {canHeart ? (
              <button
                type="button"
                aria-label={isHearted ? "Unlike listing" : "Like listing"}
                aria-pressed={isHearted}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onHeartClick?.();
                }}
                className="p-2 rounded-full bg-white/95 hover:bg-white shadow-md transition active:scale-95"
              >
                <Heart
                  className={`w-5 h-5 transition ${
                    isHearted ? "fill-rose-500 text-rose-500" : "text-gray-600"
                  }`}
                  strokeWidth={2}
                />
              </button>
            ) : (
              <div
                aria-label="Hearts on this listing"
                className="p-2 rounded-full bg-white/95 shadow-md"
                title="This is your listing"
              >
                <Heart className="w-5 h-5 fill-rose-500 text-rose-500" strokeWidth={2} />
              </div>
            )}
            <span className="min-w-[1.5rem] text-center rounded-full bg-white/95 shadow-md px-1.5 py-0.5 text-[11px] font-space font-semibold text-gray-800 tabular-nums">
              {heartCount}
            </span>
          </div>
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
