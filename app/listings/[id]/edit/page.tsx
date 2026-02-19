import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import { EditListingForm } from "@/components/listings/EditListingForm";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditListingPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirectTo=/listings/" + id + "/edit");

  const { data: listing, error } = await supabase
    .from("listings")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !listing) notFound();
  if (listing.seller_id !== user.id) redirect("/listings/" + id);

  return (
    <ProtectedRoute>
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Edit listing</h1>
        <EditListingForm listingId={id} initialData={listing} />
      </div>
    </ProtectedRoute>
  );
}
