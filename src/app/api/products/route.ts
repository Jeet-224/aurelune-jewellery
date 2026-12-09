import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { requireAdmin, sanitizeText } from "@/lib/security";
import { PRODUCTS } from "@/data/catalogue";

export async function GET() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ source: "local", products: PRODUCTS });
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    return NextResponse.json({ source: "local", products: PRODUCTS });
  }

  return NextResponse.json({ source: "supabase", products: data });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: 403 });
  }

  const adminClient = createAdminSupabaseClient();
  if (!adminClient) {
    return NextResponse.json(
      { error: "Server admin key is not configured." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const name = sanitizeText(body.name, 140);
    const slug = sanitizeText(body.slug, 140)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-");
    const description = sanitizeText(body.description, 2000);
    const metal = sanitizeText(body.metal, 120);
    const material = sanitizeText(body.material, 200);
    const priceUSD = Number(body.priceUSD);
    const priceINR = Number(body.priceINR);

    if (
      !name ||
      !slug ||
      !description ||
      !metal ||
      !material ||
      Number.isNaN(priceUSD) ||
      priceUSD < 0 ||
      Number.isNaN(priceINR) ||
      priceINR < 0
    ) {
      return NextResponse.json(
        { error: "Invalid product fields provided." },
        { status: 400 }
      );
    }

    const { data, error } = await adminClient
      .from("products")
      .insert({
        name,
        slug,
        subtitle: sanitizeText(body.subtitle, 200),
        description,
        metal,
        material,
        price_usd: priceUSD,
        price_inr: priceINR,
        is_new_arrival: Boolean(body.isNewArrival),
        is_bestseller: Boolean(body.isBestseller),
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ product: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }
}

