import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

// GET /api/dashboard/suppliers -- fetch the current user's supplier profile
export async function GET() {
  const supabase = createServerClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("suppliers")
    .select(
      `*, supplier_offerings(*), supplier_certifications(*)`
    )
    .eq("user_id", user.id)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return NextResponse.json({ supplier: null });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ supplier: data });
}

// POST /api/dashboard/suppliers -- create a new supplier listing
export async function POST(request: NextRequest) {
  const supabase = createServerClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { offerings, certifications, ...supplierData } = body;

  // Create the supplier record
  const slug = supplierData.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const { data: supplier, error: supplierError } = await supabase
    .from("suppliers")
    .insert({
      ...supplierData,
      slug,
      user_id: user.id,
      is_verified: false,
      is_featured: false,
      subscription_tier: "free",
    })
    .select()
    .single();

  if (supplierError) {
    return NextResponse.json({ error: supplierError.message }, { status: 500 });
  }

  // Insert offerings
  if (offerings?.length) {
    const offeringRows = offerings.map((o: Record<string, unknown>) => ({
      ...o,
      supplier_id: supplier.id,
    }));
    const { error: offeringError } = await supabase
      .from("supplier_offerings")
      .insert(offeringRows);
    if (offeringError) {
      console.error("Offering insert error:", offeringError.message);
    }
  }

  // Insert certifications
  if (certifications?.length) {
    const certRows = certifications.map((cert: string) => ({
      supplier_id: supplier.id,
      certification_type: cert,
    }));
    const { error: certError } = await supabase
      .from("supplier_certifications")
      .insert(certRows);
    if (certError) {
      console.error("Cert insert error:", certError.message);
    }
  }

  return NextResponse.json({ supplier }, { status: 201 });
}
