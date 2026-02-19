import { getStripeServer } from "@/lib/stripe/server";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import type { Stripe } from "stripe";

export async function POST(request: Request) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");
  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature or secret" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    const stripe = getStripeServer();
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    const { listingId, buyerId } = paymentIntent.metadata ?? {};
    if (listingId && buyerId) {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      );
      const { data: listing } = await supabase
        .from("listings")
        .select("seller_id, price")
        .eq("id", listingId)
        .single();
      if (listing) {
        await supabase.from("transactions").insert({
          listing_id: listingId,
          buyer_id: buyerId,
          seller_id: listing.seller_id,
          amount: listing.price,
          payment_method: "card",
          status: "completed",
          stripe_payment_id: paymentIntent.id,
          completed_at: new Date().toISOString(),
        });
        await supabase.from("listings").update({ status: "sold" }).eq("id", listingId);
      }
    }
  }

  return NextResponse.json({ received: true });
}
