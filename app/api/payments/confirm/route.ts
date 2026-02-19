import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { paymentIntentId, listingId } = body;
  if (!paymentIntentId || !listingId) {
    return NextResponse.json({ error: "Missing paymentIntentId or listingId" }, { status: 400 });
  }

  const { data: listing } = await supabase
    .from("listings")
    .select("id, seller_id, price")
    .eq("id", listingId)
    .single();

  if (!listing) return NextResponse.json({ error: "Listing not found" }, { status: 404 });

  const { error } = await supabase.from("transactions").insert({
    listing_id: listingId,
    buyer_id: user.id,
    seller_id: listing.seller_id,
    amount: listing.price,
    payment_method: "card",
    status: "completed",
    stripe_payment_id: paymentIntentId,
    completed_at: new Date().toISOString(),
  });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await supabase.from("listings").update({ status: "sold" }).eq("id", listingId);

  return NextResponse.json({ ok: true });
}
