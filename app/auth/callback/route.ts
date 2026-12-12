import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSafeRedirectPath } from "@/lib/supabase/config";
import { defaultLocale, locales, type Locale } from "@/lib/dictionaries";

function resolveLang(request: NextRequest): Locale {
  const paramLang = request.nextUrl.searchParams.get("lang");
  if (paramLang && locales.includes(paramLang as Locale)) {
    return paramLang as Locale;
  }
  const cookieLang = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookieLang && locales.includes(cookieLang as Locale)) {
    return cookieLang as Locale;
  }
  return defaultLocale;
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const lang = resolveLang(request);
  const nextPath = getSafeRedirectPath(
    searchParams.get("next"),
    `/${lang}/account`
  );

  if (!code) {
    return NextResponse.redirect(
      new URL(`/${lang}/login?error=missing_code`, origin)
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.redirect(
      new URL(`/${lang}/login?error=auth_not_configured`, origin)
    );
  }

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(
      new URL(`/${lang}/login?error=oauth_callback_failed`, origin)
    );
  }

  const forwardedHost = request.headers.get("x-forwarded-host");
  const isLocalEnv = process.env.NODE_ENV === "development";

  if (isLocalEnv) {
    return NextResponse.redirect(`${origin}${nextPath}`);
  }
  if (forwardedHost) {
    return NextResponse.redirect(`https://${forwardedHost}${nextPath}`);
  }
  return NextResponse.redirect(`${origin}${nextPath}`);
}
