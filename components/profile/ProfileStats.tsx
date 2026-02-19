"use client";

interface ProfileStatsProps {
  userId: string | null;
  listingCount?: number;
  rating?: number;
}

export function ProfileStats({
  userId,
  listingCount = 0,
  rating = 0,
}: ProfileStatsProps) {
  return (
    <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div className="p-4 bg-white rounded-xl border border-gray-200">
        <p className="font-clash text-2xl font-bold text-brand-neon">{listingCount}</p>
        <p className="text-sm text-gray-600">Listings</p>
      </div>
      <div className="p-4 bg-white rounded-xl border border-gray-200">
        <p className="text-2xl font-bold">{rating.toFixed(1)}</p>
        <p className="text-sm text-gray-600">Rating</p>
      </div>
    </div>
  );
}
