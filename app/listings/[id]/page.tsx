import { createClient } from "@/lib/supabase/server";
import { ListingDetail } from "@/components/listings/ListingDetail";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ListingPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: listing, error } = await supabase
    .from("listings")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !listing) notFound();

  const { data: { user } } = await supabase.auth.getUser();
  const isOwner = user?.id === listing.seller_id;

  const { data: heartData } = await supabase.rpc("get_listing_heart_count", {
    listing_id_in: id,
  });
  const heartCount = typeof heartData === "number" ? heartData : Number(heartData) || 0;

  return (
    <div className="p-6">
      <ListingDetail
        listing={listing}
        isOwner={!!isOwner}
        heartCount={heartCount}
      />
      {!isOwner && user && (
        <div className="mt-6">
          <Link href={`/messages?listing=${id}`}>
            <Button variant="primary">Message seller</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
