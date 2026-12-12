import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  createPolarCustomerPortalUrl,
  isPolarConfigured,
} from "@/lib/billing/polar";

export async function POST() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase Auth is not configured." },
      { status: 503 }
    );
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isPolarConfigured()) {
    return NextResponse.json(
      { error: "Polar is not configured." },
      { status: 503 }
    );
  }

  const { data: sub } = await supabase
    .from("subscriptions")
    .select("provider_customer_id")
    .eq("user_id", user.id)
    .eq("billing_provider", "polar")
    .maybeSingle();

  const portalUrl = await createPolarCustomerPortalUrl({
    customerId: sub?.provider_customer_id ?? null,
    externalCustomerId: user.id,
  });

  if (!portalUrl) {
    return NextResponse.json(
      { error: "Unable to create Polar customer portal session." },
      { status: 502 }
    );
  }

  return NextResponse.json({ portalUrl });
}
