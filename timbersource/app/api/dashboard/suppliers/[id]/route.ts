import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

// PATCH /api/dashboard/suppliers/[id] -- update a supplier listing
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Verify ownership
  const { data: existing } = await supabase
    .from("suppliers")
    .select("id, user_id")
    .eq("id", params.id)
    .single();

  if (!existing || existing.user_id !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const { offerings, certifications, ...supplierData } = body;

  // Update supplier
  const { data: supplier, error: supplierError } = await supabase
    .from("suppliers")
    .update(supplierData)
    .eq("id", params.id)
    .select()
    .single();

  if (supplierError) {
    return NextResponse.json({ error: supplierError.message }, { status: 500 });
  }

  // Replace offerings if provided
  if (offerings) {
    await supabase.from("supplier_offerings").delete().eq("supplier_id", params.id);
    if (offerings.length) {
      const rows = offerings.map((o: Record<string, unknown>) => ({ ...o, supplier_id: params.id }));
      await supabase.from("supplier_offerings").insert(rows);
    }
  }

  // Replace certifications if provided
  if (certifications) {
    await supabase.from("supplier_certifications").delete().eq("supplier_id", params.id);
    if (certifications.length) {
      const rows = certifications.map((cert: string) => ({
        supplier_id: params.id,
        certification_type: cert,
      }));
      await supabase.from("supplier_certifications").insert(rows);
    }
  }

  return NextResponse.json({ supplier });
}

// DELETE /api/dashboard/suppliers/[id] -- delete a supplier listing
export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: existing } = await supabase
    .from("suppliers")
    .select("id, user_id")
    .eq("id", params.id)
    .single();

  if (!existing || existing.user_id !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { error } = await supabase.from("suppliers").delete().eq("id", params.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
