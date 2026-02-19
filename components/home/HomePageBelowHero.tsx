"use client";

import Link from "next/link";
import { useAuth } from "@/lib/hooks/useAuth";
import { ListingGrid } from "@/components/listings/ListingGrid";

const CATEGORIES = ["Class materials", "Tech", "Clothing", "Hobby", "Furniture", "Other"];

export function HomePageBelowHero() {
  const { user, loading } = useAuth();

  if (loading || !user) return null;

  return (
    <>
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-space text-2xl font-bold mb-6 text-brand-black">Categories</h2>
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={`/listings?category=${encodeURIComponent(cat)}`}
                className="inline-flex items-center rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-200 transition"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-space text-2xl font-bold mb-6 text-brand-black">Recent listings</h2>
          <ListingGrid listings={[]} isLoading={false} />
        </div>
      </section>
    </>
  );
}
