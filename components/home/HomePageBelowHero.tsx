"use client";

import Link from "next/link";
import { useAuth } from "@/lib/hooks/useAuth";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { HomeLoggedOutSections } from "./HomeLoggedOutSections";

const CATEGORIES = ["Class materials", "Tech", "Clothing", "Hobby", "Furniture", "Other"];

export function HomePageBelowHero() {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (!user) {
    return <HomeLoggedOutSections />;
  }

  return (
    <div className="bg-brand-white">
      <section className="py-14 md:py-16 px-4 border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="inline-block text-xs font-space uppercase tracking-[0.25em] text-gray-500 mb-2">
                Browse
              </span>
              <h2 className="font-clash text-3xl md:text-4xl font-bold tracking-tight text-brand-black">
                Categories
              </h2>
            </div>
            <Link
              href="/listings"
              className="hidden sm:inline-block font-space text-sm font-medium text-gray-600 hover:text-brand-black transition"
            >
              View all →
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={`/listings?category=${encodeURIComponent(cat)}`}
                className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-space font-medium text-gray-700 border border-gray-200 shadow-sm hover:border-gray-400 hover:shadow transition"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-16 px-4 border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-space uppercase tracking-[0.25em] text-gray-500 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
                </span>
                Hot on campus
              </span>
              <h2 className="font-clash text-3xl md:text-4xl font-bold tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-brand-black/90 to-rose-500">
                  Trending now
                </span>
              </h2>
            </div>
            <Link
              href="/listings?sort=trending"
              className="hidden sm:inline-block font-space text-sm font-medium text-gray-600 hover:text-brand-black transition"
            >
              View all →
            </Link>
          </div>
          <ListingGrid listings={[]} isLoading={false} />
        </div>
      </section>
    </div>
  );
}
