import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getBillingProduct } from "@/lib/billing/catalog";
import {
  getPolarConfig,
  mapPolarSubscriptionStatus,
  resolveProductByPolarProductId,
  verifyPolarWebhookSignature,
} from "@/lib/billing/polar";

interface PolarWebhookPayload {
  type?: string;
  data?: {
    id?: string;
    status?: string;
    billing_reason?: string;
    product_id?: string;
    customer_id?: string;
    subscription_id?: string | null;
    current_period_end?: string | null;
    cancel_at_period_end?: boolean;
    customer?: {
      id?: string;
      external_id?: string | null;
    };
    metadata?: {
      user_id?: string;
      product_code?: string;
    };
  };
}

export async function POST(request: NextRequest) {
  const { webhookSecret } = getPolarConfig();
  if (!webhookSecret) {
    return NextResponse.json(
      { error: "Polar webhook secret is not configured." },
      { status: 503 }
    );
  }

  const rawBody = await request.text();
  const isValid = verifyPolarWebhookSignature(
    rawBody,
    {
      webhookId: request.headers.get("webhook-id"),
      webhookTimestamp: request.headers.get("webhook-timestamp"),
      webhookSignature: request.headers.get("webhook-signature"),
    },
    webhookSecret
  );

  if (!isValid) {
    return NextResponse.json(
      { error: "Invalid Polar webhook signature" },
      { status: 401 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY is not configured." },
      { status: 503 }
    );
  }

  let payload: PolarWebhookPayload;
  try {
    payload = JSON.parse(rawBody) as PolarWebhookPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const eventType = payload.type || "";
  const data = payload.data || {};
  const dataId = data.id ? String(data.id) : "";
  const metaUserId = data.metadata?.user_id?.trim() || "";
  const externalUserId = data.customer?.external_id?.trim() || "";
  const productCode = data.metadata?.product_code?.trim() || "";

  const product =
    (productCode ? getBillingProduct(productCode) : undefined) ||
    resolveProductByPolarProductId(data.product_id);

  // 1. Order Paid (handles BOTH one-time credit packs AND monthly subscription billing cycles)
  if (eventType === "order.paid") {
    let userId = metaUserId || externalUserId;

    if (!userId && data.subscription_id) {
      const { data: existing } = await admin
        .from("subscriptions")
        .select("user_id")
        .eq("provider_subscription_id", data.subscription_id)
        .maybeSingle();
      userId = existing?.user_id || "";
    }

    if (userId && product && dataId) {
      const isSubscriptionOrder =
        product.type === "subscription" || Boolean(data.subscription_id);
      const idempotencyKey = `polar_order_${dataId}`;

      const { error } = await admin.from("credit_ledger").upsert(
        {
          user_id: userId,
          delta: product.credits,
          reason: isSubscriptionOrder ? "subscription_grant" : "pack_purchase",
          idempotency_key: idempotencyKey,
          metadata: {
            provider: "polar",
            order_id: dataId,
            subscription_id: data.subscription_id || null,
            billing_reason: data.billing_reason || null,
            product_code: product.code,
          },
        },
        { onConflict: "idempotency_key", ignoreDuplicates: true }
      );

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json({ received: true });
  }

  // 2. Order Refunded (automatically claw back credits granted by that order, idempotently)
  if (eventType === "order.refunded") {
    if (dataId) {
      const originalKey = `polar_order_${dataId}`;
      const { data: originalGrant } = await admin
        .from("credit_ledger")
        .select("user_id, delta")
        .eq("idempotency_key", originalKey)
        .maybeSingle();

      if (originalGrant && originalGrant.delta > 0) {
        const refundKey = `polar_refund_${dataId}`;
        const { error } = await admin.from("credit_ledger").upsert(
          {
            user_id: originalGrant.user_id,
            delta: -originalGrant.delta,
            reason: "manual_adjustment",
            idempotency_key: refundKey,
            metadata: {
              provider: "polar",
              order_id: dataId,
              refund_of: originalKey,
              event: "order.refunded",
            },
          },
          { onConflict: "idempotency_key", ignoreDuplicates: true }
        );

        if (error) {
          return NextResponse.json({ error: error.message }, { status: 500 });
        }
      }
    }

    return NextResponse.json({ received: true });
  }

  // 3. Subscription Lifecycle Sync
  if (
    eventType === "subscription.created" ||
    eventType === "subscription.updated" ||
    eventType === "subscription.active" ||
    eventType === "subscription.canceled" ||
    eventType === "subscription.uncanceled" ||
    eventType === "subscription.revoked"
  ) {
    let userId = metaUserId || externalUserId;

    if (!userId && dataId) {
      const { data: existing } = await admin
        .from("subscriptions")
        .select("user_id")
        .eq("provider_subscription_id", dataId)
        .maybeSingle();
      userId = existing?.user_id || "";
    }

    if (userId && dataId) {
      const status =
        eventType === "subscription.revoked"
          ? "canceled"
          : mapPolarSubscriptionStatus(data.status);

      const { error } = await admin.from("subscriptions").upsert(
        {
          user_id: userId,
          billing_provider: "polar",
          provider_customer_id: data.customer_id || data.customer?.id || null,
          provider_subscription_id: dataId,
          plan_code: product?.code || "sub_pro_monthly",
          status,
          current_period_end: data.current_period_end || null,
          cancel_at_period_end: Boolean(data.cancel_at_period_end),
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      );

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json({ received: true });
  }

  return NextResponse.json({ received: true, ignored: eventType });
}
