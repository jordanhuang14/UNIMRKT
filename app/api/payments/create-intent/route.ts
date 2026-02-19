import { createClient } from "@/lib/supabase/server";
import { getStripeServer } from "@/lib/stripe/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { amount, listingId } = body;
  if (amount == null || !listingId) {
    return NextResponse.json({ error: "Missing amount or listingId" }, { status: 400 });
  }

  const amountCents = Math.round(parseFloat(amount) * 100);
  if (amountCents < 50) return NextResponse.json({ error: "Minimum amount is $0.50" }, { status: 400 });

  try {
    const stripe = getStripeServer();
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountCents,
      currency: "usd",
      metadata: { listingId, buyerId: user.id },
    });
    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create payment intent" }, { status: 500 });
  }
}
