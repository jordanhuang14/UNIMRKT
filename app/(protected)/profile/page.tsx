import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProfileStats } from "@/components/profile/ProfileStats";
import { ReviewsList } from "@/components/profile/ReviewsList";

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirectTo=/profile");

  const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).single();
  const { data: listings } = await supabase.from("listings").select("id").eq("seller_id", user.id);
  const { data: reviews } = await supabase.from("reviews").select("rating, comment, created_at").eq("reviewed_user_id", user.id);

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Profile</h1>
      <ProfileHeader
        userId={user.id}
        fullName={profile?.full_name ?? user.email ?? "User"}
        avatarUrl={profile?.avatar_url ?? null}
        university={profile?.university ?? null}
      />
      <ProfileStats
        userId={user.id}
        listingCount={listings?.length ?? 0}
        rating={profile?.rating ?? 0}
      />
      <section className="mt-8">
        <h2 className="text-xl font-bold mb-4">Reviews</h2>
        <ReviewsList userId={user.id} reviews={reviews ?? []} />
      </section>
    </div>
  );
}
