import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? undefined;
  const condition = searchParams.get("condition") ?? undefined;
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const search = searchParams.get("search") ?? undefined;
  const sellerId = searchParams.get("sellerId") ?? undefined;
  const limit = Math.min(parseInt(searchParams.get("limit") ?? "20", 10), 100);

  const supabase = await createClient();
  let query = supabase
    .from("listings")
    .select("*")
    .eq("status", "available")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (category) query = query.eq("category", category);
  if (condition) query = query.eq("condition", condition);
  if (minPrice != null && minPrice !== "") query = query.gte("price", parseFloat(minPrice));
  if (maxPrice != null && maxPrice !== "") query = query.lte("price", parseFloat(maxPrice));
  if (sellerId) query = query.eq("seller_id", sellerId);
  if (search) query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { title, description, price, category, condition, images, location, payment_methods } = body;

  if (!title || !description || price == null) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("listings")
    .insert({
      seller_id: user.id,
      title,
      description,
      price: parseFloat(price),
      category: category ?? "Other",
      condition: condition ?? "Used",
      images: images ?? [],
      location: location ?? null,
      payment_methods: payment_methods ?? [],
    })
    .select("id")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ id: data.id });
}
