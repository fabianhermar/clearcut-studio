import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isPolarConfigured } from "@/lib/billing/polar";

export async function GET() {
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

  const [balanceRes, subRes, ledgerRes] = await Promise.all([
    supabase.rpc("get_my_credit_balance"),
    supabase
      .from("subscriptions")
      .select(
        "plan_code, status, current_period_end, cancel_at_period_end, billing_provider"
      )
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("credit_ledger")
      .select("id, delta, reason, model_id, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(12),
  ]);

  const balance = typeof balanceRes.data === "number" ? balanceRes.data : 0;

  return NextResponse.json({
    balance,
    subscription: subRes.data ?? null,
    ledger: ledgerRes.data ?? [],
    billingEnabled: isPolarConfigured(),
  });
}
