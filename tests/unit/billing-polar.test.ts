import { describe, it, expect, vi } from "vitest";
import crypto from "node:crypto";

vi.mock("server-only", () => ({}));

import {
  BILLING_PRODUCTS,
  estimateModelCreditCost,
  getBillingProduct,
} from "@/lib/billing/catalog";
import {
  mapPolarSubscriptionStatus,
  verifyPolarWebhookSignature,
} from "@/lib/billing/polar";

describe("Polar.sh billing & credit catalog", () => {
  it("verifies valid Standard Webhooks signatures and rejects tampered or expired payloads", () => {
    const secret = "polar_whs_test_secret_123456";
    const webhookId = "msg_01JTEST123";
    const now = 1_750_000_000;
    const timestamp = String(now);
    const body = JSON.stringify({ type: "order.paid", data: { id: "ord_123" } });

    const sig = crypto
      .createHmac("sha256", Buffer.from(secret, "utf8"))
      .update(`${webhookId}.${timestamp}.${body}`, "utf8")
      .digest("base64");

    expect(
      verifyPolarWebhookSignature(
        body,
        {
          webhookId,
          webhookTimestamp: timestamp,
          webhookSignature: `v1,${sig}`,
        },
        secret,
        now
      )
    ).toBe(true);

    // Tampered payload rejected
    expect(
      verifyPolarWebhookSignature(
        body + " ",
        {
          webhookId,
          webhookTimestamp: timestamp,
          webhookSignature: `v1,${sig}`,
        },
        secret,
        now
      )
    ).toBe(false);

    // Replay attack (>5 min old) rejected
    expect(
      verifyPolarWebhookSignature(
        body,
        {
          webhookId,
          webhookTimestamp: timestamp,
          webhookSignature: `v1,${sig}`,
        },
        secret,
        now + 400
      )
    ).toBe(false);
  });

  it("maps Polar subscription statuses accurately", () => {
    expect(mapPolarSubscriptionStatus("active")).toBe("active");
    expect(mapPolarSubscriptionStatus("trialing")).toBe("trialing");
    expect(mapPolarSubscriptionStatus("past_due")).toBe("past_due");
    expect(mapPolarSubscriptionStatus("unpaid")).toBe("past_due");
    expect(mapPolarSubscriptionStatus("canceled")).toBe("canceled");
    expect(mapPolarSubscriptionStatus("incomplete_expired")).toBe("canceled");
    expect(mapPolarSubscriptionStatus(undefined)).toBe("inactive");
  });

  it("estimates credit costs across image resolutions (1K/2K/4K/8K), audio, and video tiers", () => {
    expect(estimateModelCreditCost("image", "gemini-3.1-flash-lite-image", 4, "1K")).toBe(16);
    expect(estimateModelCreditCost("image", "gemini-3.1-flash-image", 2, "1K")).toBe(16);
    expect(estimateModelCreditCost("image", "gemini-3-pro-image", 1, "1K")).toBe(15);
    expect(estimateModelCreditCost("image", "gemini-nano-banana-3", 1, "2K")).toBe(23);
    expect(estimateModelCreditCost("image", "gemini-nano-banana-3", 1, "4K")).toBe(30);
    expect(estimateModelCreditCost("image", "gemini-nano-banana-3", 1, "8K")).toBe(45);
    expect(estimateModelCreditCost("audio", "gemini-2.5-flash-preview-tts", 1)).toBe(5);
    expect(estimateModelCreditCost("audio", "lyria-3.5", 1)).toBe(20);
    expect(estimateModelCreditCost("video", "veo-3.1-fast-generate-001", 1)).toBe(50);
    expect(estimateModelCreditCost("video", "veo-3.1-generate-001", 1)).toBe(90);
  });

  it("defines valid packs and monthly subscription mapped to Polar product env vars", () => {
    expect(BILLING_PRODUCTS.length).toBe(4);
    expect(getBillingProduct("pack_starter")?.credits).toBe(500);
    expect(getBillingProduct("pack_creator")?.credits).toBe(1800);
    expect(getBillingProduct("pack_studio")?.credits).toBe(4800);
    expect(getBillingProduct("sub_pro_monthly")?.credits).toBe(2000);
    expect(getBillingProduct("pack_starter")?.envVar).toBe("POLAR_PRODUCT_PACK_STARTER");
    expect(getBillingProduct("pack_creator")?.envVar).toBe("POLAR_PRODUCT_PACK_CREATOR");
    expect(getBillingProduct("pack_studio")?.envVar).toBe("POLAR_PRODUCT_PACK_STUDIO");
    expect(getBillingProduct("sub_pro_monthly")?.envVar).toBe(
      "POLAR_PRODUCT_SUB_PRO_MONTHLY"
    );
  });
});
