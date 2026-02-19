import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProfileStats } from "@/components/profile/ProfileStats";
import { ReviewsList } from "@/components/profile/ReviewsList";
import { ListingGrid } from "@/components/listings/ListingGrid";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function UserProfilePage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: profile, error: profileError } = await supabase
    .from("users")
    .select("*")
    .eq("id", id)
    .single();

  if (profileError || !profile) notFound();

  const { data: listings } = await supabase
    .from("listings")
    .select("*")
    .eq("seller_id", id)
    .eq("status", "available")
    .order("created_at", { ascending: false });

  const { data: reviews } = await supabase
    .from("reviews")
    .select("rating, comment, created_at")
    .eq("reviewed_user_id", id);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <ProfileHeader
        userId={id}
        fullName={profile.full_name}
        avatarUrl={profile.avatar_url}
        university={profile.university}
      />
      <ProfileStats userId={id} listingCount={listings?.length ?? 0} rating={profile.rating} />
      <section className="mt-8">
        <h2 className="text-xl font-bold mb-4">Listings</h2>
        <ListingGrid listings={listings ?? []} />
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-bold mb-4">Reviews</h2>
        <ReviewsList userId={id} reviews={reviews ?? []} />
      </section>
    </div>
  );
}
