import "server-only";
import crypto from "node:crypto";
import {
  BILLING_PRODUCTS,
  type BillingProduct,
  type BillingProductCode,
} from "./catalog";

export function getPolarConfig() {
  const server =
    process.env.POLAR_SERVER?.trim().toLowerCase() === "sandbox"
      ? "sandbox"
      : "production";

  return {
    accessToken: process.env.POLAR_ACCESS_TOKEN?.trim() || "",
    webhookSecret: process.env.POLAR_WEBHOOK_SECRET?.trim() || "",
    server,
    apiBase:
      server === "sandbox"
        ? "https://sandbox-api.polar.sh/v1"
        : "https://api.polar.sh/v1",
  };
}

export function isPolarConfigured(): boolean {
  return Boolean(getPolarConfig().accessToken);
}

export function getPolarProductId(code: BillingProductCode): string {
  const product = BILLING_PRODUCTS.find((p) => p.code === code);
  if (!product) return "";
  return process.env[product.envVar]?.trim() || "";
}

export function resolveProductByPolarProductId(
  productId: string | null | undefined
): BillingProduct | undefined {
  if (!productId) return undefined;
  const target = productId.trim();
  if (!target) return undefined;

  return BILLING_PRODUCTS.find((product) => {
    const configured = process.env[product.envVar]?.trim();
    return Boolean(configured && configured === target);
  });
}

function getWebhookSigningKey(secret: string): Buffer {
  const trimmed = secret.trim();
  // Standard Webhooks base64 secrets prefixed with whsec_
  if (trimmed.startsWith("whsec_")) {
    return Buffer.from(trimmed.slice("whsec_".length), "base64");
  }
  // Polar webhook secrets (polar_whs_... or raw string) are signed using UTF-8 bytes
  return Buffer.from(trimmed, "utf8");
}

/**
 * Verifies Polar Standard Webhooks signature (webhook-id, webhook-timestamp, webhook-signature).
 * Uses constant-time comparison and a 5-minute replay tolerance window.
 */
export function verifyPolarWebhookSignature(
  rawBody: string,
  headers: {
    webhookId: string | null;
    webhookTimestamp: string | null;
    webhookSignature: string | null;
  },
  secret: string,
  nowEpochSeconds = Math.floor(Date.now() / 1000)
): boolean {
  const { webhookId, webhookTimestamp, webhookSignature } = headers;
  if (!rawBody || !webhookId || !webhookTimestamp || !webhookSignature || !secret) {
    return false;
  }

  const ts = Number.parseInt(webhookTimestamp, 10);
  if (!Number.isFinite(ts) || Math.abs(nowEpochSeconds - ts) > 300) {
    return false;
  }

  const signedContent = `${webhookId}.${webhookTimestamp}.${rawBody}`;
  const key = getWebhookSigningKey(secret);
  const expectedSig = crypto
    .createHmac("sha256", key)
    .update(signedContent, "utf8")
    .digest("base64");

  const expectedBuf = Buffer.from(expectedSig, "utf8");

  // Header can contain space-delimited signatures: "v1,<base64> v1,<base64>"
  const candidates = webhookSignature.trim().split(/\s+/);
  for (const candidate of candidates) {
    const [version, sigValue] = candidate.split(",", 2);
    if (version !== "v1" || !sigValue) continue;
    const providedBuf = Buffer.from(sigValue, "utf8");
    if (
      providedBuf.length === expectedBuf.length &&
      crypto.timingSafeEqual(expectedBuf, providedBuf)
    ) {
      return true;
    }
  }

  return false;
}

export async function createPolarCheckout(params: {
  productId: string;
  userId: string;
  userEmail: string;
  userName?: string;
  productCode: BillingProductCode;
  successUrl: string;
}): Promise<{ checkoutUrl: string }> {
  const { accessToken, apiBase } = getPolarConfig();
  if (!accessToken) {
    throw new Error("POLAR_NOT_CONFIGURED");
  }

  const response = await fetch(`${apiBase}/checkouts/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      products: [params.productId],
      customer_email: params.userEmail,
      customer_name: params.userName || undefined,
      external_customer_id: params.userId,
      success_url: params.successUrl,
      metadata: {
        user_id: params.userId,
        product_code: params.productCode,
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(
      `Polar checkout failed (${response.status}): ${errText.slice(0, 220)}`
    );
  }

  const data = (await response.json()) as { url?: string };
  if (!data.url) {
    throw new Error("Polar did not return a checkout URL.");
  }

  return { checkoutUrl: data.url };
}

export async function createPolarCustomerPortalUrl(params: {
  customerId?: string | null;
  externalCustomerId?: string | null;
}): Promise<string | null> {
  const { accessToken, apiBase } = getPolarConfig();
  if (!accessToken) return null;

  const body = params.customerId
    ? { customer_id: params.customerId }
    : params.externalCustomerId
    ? { external_customer_id: params.externalCustomerId }
    : null;

  if (!body) return null;

  const response = await fetch(`${apiBase}/customer-sessions/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) return null;

  const data = (await response.json()) as { customer_portal_url?: string };
  return data.customer_portal_url || null;
}

export function mapPolarSubscriptionStatus(
  status: string | undefined
): "inactive" | "trialing" | "active" | "past_due" | "canceled" | "paused" {
  switch (status) {
    case "trialing":
      return "trialing";
    case "active":
      return "active";
    case "past_due":
    case "unpaid":
      return "past_due";
    case "canceled":
    case "incomplete_expired":
      return "canceled";
    default:
      return "inactive";
  }
}
