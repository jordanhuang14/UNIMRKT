"use client";

interface ReviewsListProps {
  userId: string | null;
  reviews?: Array<{ rating: number; comment: string | null; created_at: string }>;
}

export function ReviewsList({ userId, reviews = [] }: ReviewsListProps) {
  if (reviews.length === 0) {
    return <p className="text-gray-500">No reviews yet.</p>;
  }
  return (
    <ul className="space-y-4">
      {reviews.map((r, i) => (
        <li key={i} className="p-4 bg-white rounded-xl border border-gray-200">
          <p className="font-medium">{r.rating}/5</p>
          {r.comment && <p className="text-gray-600 mt-1">{r.comment}</p>}
          <p className="text-sm text-gray-400 mt-2">{r.created_at}</p>
        </li>
      ))}
    </ul>
  );
}
