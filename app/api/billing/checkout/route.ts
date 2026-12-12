import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  getBillingProduct,
  type BillingProductCode,
} from "@/lib/billing/catalog";
import {
  createPolarCheckout,
  getPolarProductId,
  isPolarConfigured,
} from "@/lib/billing/polar";

const CheckoutRequestSchema = z.object({
  productCode: z.enum([
    "pack_starter",
    "pack_creator",
    "pack_studio",
    "sub_pro_monthly",
  ]),
  lang: z.enum(["es", "en"]).optional().default("es"),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = CheckoutRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid productCode or lang" },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Authentication service is not configured." },
      { status: 503 }
    );
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user || !user.email) {
    return NextResponse.json(
      { error: "Sign in required to purchase credits or subscribe." },
      { status: 401 }
    );
  }

  const { productCode, lang } = parsed.data;

  if (process.env.NEXT_PUBLIC_CREDITS_PURCHASE_ENABLED !== "true") {
    return NextResponse.json(
      {
        error:
          lang === "es"
            ? "El sistema de créditos está en fase experimental y las compras están temporalmente pausadas. Puedes usar Prompt Studio gratis en modo BYOK."
            : "The credit system is currently in experimental preview and purchases are temporarily paused. You can use Prompt Studio for free in BYOK mode.",
        code: "CREDITS_EXPERIMENTAL_PAUSED",
      },
      { status: 503 }
    );
  }

  const product = getBillingProduct(productCode);
  if (!product) {
    return NextResponse.json({ error: "Unknown product" }, { status: 404 });
  }

  if (!isPolarConfigured()) {
    return NextResponse.json(
      {
        error:
          lang === "es"
            ? "Polar aún no está configurado en las variables de entorno del servidor (POLAR_ACCESS_TOKEN)."
            : "Polar is not configured in server environment variables yet (POLAR_ACCESS_TOKEN).",
        code: "POLAR_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const polarProductId = getPolarProductId(productCode as BillingProductCode);
  if (!polarProductId) {
    return NextResponse.json(
      {
        error:
          lang === "es"
            ? `Falta configurar ${product.envVar} en el servidor.`
            : `Missing server product configuration (${product.envVar}).`,
        code: "PRODUCT_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const origin = request.nextUrl.origin;
  const successUrl = `${origin}/${lang}/account?billing=success&checkout_id={CHECKOUT_ID}`;

  try {
    const { checkoutUrl } = await createPolarCheckout({
      productId: polarProductId,
      userId: user.id,
      userEmail: user.email,
      userName:
        (user.user_metadata?.full_name as string | undefined) ||
        (user.user_metadata?.name as string | undefined),
      productCode,
      successUrl,
    });

    return NextResponse.json({ checkoutUrl });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Checkout failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
