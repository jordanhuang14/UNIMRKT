import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const listingId = searchParams.get("listingId");
  const otherUserId = searchParams.get("otherUserId");

  if (listingId && otherUserId) {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .or(`and(sender_id.eq.${user.id},receiver_id.eq.${otherUserId}),and(sender_id.eq.${otherUserId},receiver_id.eq.${user.id})`)
      .eq("listing_id", listingId)
      .order("created_at", { ascending: true });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data ?? []);
  }

  // List conversations (simplified: get distinct receiver/sender pairs)
  const { data: sent } = await supabase
    .from("messages")
    .select("receiver_id, created_at, content")
    .eq("sender_id", user.id)
    .order("created_at", { ascending: false });
  const { data: received } = await supabase
    .from("messages")
    .select("sender_id, created_at, content")
    .eq("receiver_id", user.id)
    .order("created_at", { ascending: false });

  const conversations: Array<{ otherUserId: string; lastMessage: string; lastAt: string }> = [];
  const seen = new Set<string>();
  const merge = (
    arr: Array<Record<string, string | null>> | null,
    otherKey: "receiver_id" | "sender_id"
  ) => {
    if (!arr) return;
    for (const row of arr) {
      const id = row[otherKey] as string;
      if (seen.has(id)) continue;
      seen.add(id);
      conversations.push({
        otherUserId: id,
        lastMessage: row.content ?? "",
        lastAt: row.created_at ?? "",
      });
    }
  };
  merge(sent ?? [], "receiver_id");
  merge(received ?? [], "sender_id");

  return NextResponse.json(conversations);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { listing_id, receiver_id, content } = body;
  if (!receiver_id || !content) {
    return NextResponse.json({ error: "Missing receiver_id or content" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("messages")
    .insert({
      listing_id: listing_id ?? null,
      sender_id: user.id,
      receiver_id,
      content,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
