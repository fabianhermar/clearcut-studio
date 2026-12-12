import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSafeRedirectPath } from "@/lib/supabase/config";

export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut();
  }

  const nextPath = getSafeRedirectPath(
    request.nextUrl.searchParams.get("next"),
    "/es"
  );
  return NextResponse.redirect(new URL(nextPath, request.url), { status: 303 });
}
