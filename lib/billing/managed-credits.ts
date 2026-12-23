import crypto from "node:crypto";
import type { NextRequest } from "next/server";
import type { AiProviderId } from "@/lib/ai-studio/types";
import { getModelById } from "@/lib/ai-studio/providers";
import { estimateModelCreditCost } from "./catalog";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type AiExecutionMode = "byok" | "credits";

const SERVER_PROVIDER_ENV_MAP: Partial<Record<AiProviderId, string>> = {
  gemini: "CLEARCUT_AI_GEMINI_API_KEY",
  openai: "CLEARCUT_AI_OPENAI_API_KEY",
  xai: "CLEARCUT_AI_XAI_API_KEY",
  bfl: "CLEARCUT_AI_BFL_API_KEY",
  fal: "CLEARCUT_AI_FAL_API_KEY",
  stability: "CLEARCUT_AI_STABILITY_API_KEY",
  elevenlabs: "CLEARCUT_AI_ELEVENLABS_API_KEY",
};

export function getServerProviderApiKey(provider: AiProviderId): string {
  const envVar = SERVER_PROVIDER_ENV_MAP[provider];
  if (!envVar) return "";
  return process.env[envVar]?.trim() || "";
}

export interface ManagedCreditContext {
  mode: "credits";
  apiKey: string;
  userId: string;
  cost: number;
  remainingBalance: number;
  idempotencyKey: string;
  refund: (amount: number, reasonDetail?: string) => Promise<number | null>;
}

export interface ByokExecutionContext {
  mode: "byok";
  apiKey: string;
}

export type ResolvedAiExecution =
  | { ok: true; context: ByokExecutionContext | ManagedCreditContext }
  | { ok: false; status: number; error: string; code?: string; balance?: number; required?: number };

export async function resolveAiExecutionAuth(params: {
  req: NextRequest;
  provider: AiProviderId;
  kind: "image" | "video" | "audio";
  modelId: string;
  quantity?: number;
  resolution?: "0.5K" | "1K" | "2K" | "4K" | "8K";
  chargeCredits?: boolean;
}): Promise<ResolvedAiExecution> {
  const {
    req,
    provider,
    kind,
    modelId,
    quantity = 1,
    resolution = "1K",
    chargeCredits = true,
  } = params;
  const billingMode = (req.headers.get("x-billing-mode") || "byok")
    .trim()
    .toLowerCase();
  const clientApiKey = (req.headers.get("x-api-key") || "").trim();

  // Standard BYOK path (default, 100% free, zero server credits touched)
  if (billingMode !== "credits") {
    if (!clientApiKey) {
      return {
        ok: false,
        status: 401,
        error: "Missing API key header (x-api-key).",
        code: "MISSING_API_KEY",
      };
    }
    return {
      ok: true,
      context: { mode: "byok", apiKey: clientApiKey },
    };
  }

  // Managed Credits path
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      ok: false,
      status: 503,
      error: "Supabase Auth is not configured on the server.",
      code: "AUTH_NOT_CONFIGURED",
    };
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      ok: false,
      status: 401,
      error: "Sign in to use ClearCut Studio credits, or switch to BYOK mode.",
      code: "UNAUTHORIZED",
    };
  }

  // Prices are derived from the model id, so only catalog models may spend server keys
  const catalogModel = getModelById(modelId);
  if (!catalogModel || catalogModel.provider !== provider || !catalogModel.kinds.includes(kind)) {
    return {
      ok: false,
      status: 400,
      error: `Model "${modelId}" is not available with credits.`,
      code: "MODEL_NOT_MANAGED",
    };
  }

  const serverApiKey = getServerProviderApiKey(provider);
  if (!serverApiKey) {
    return {
      ok: false,
      status: 503,
      error: `Managed credits are not yet enabled for provider "${provider}". You can still use it for free in BYOK mode.`,
      code: "PROVIDER_NOT_MANAGED",
    };
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return {
      ok: false,
      status: 503,
      error: "Server credit ledger is not configured (SUPABASE_SERVICE_ROLE_KEY).",
      code: "LEDGER_NOT_CONFIGURED",
    };
  }

  // Video polling does not charge again; only validates session + server key
  if (!chargeCredits) {
    return {
      ok: true,
      context: {
        mode: "credits",
        apiKey: serverApiKey,
        userId: user.id,
        cost: 0,
        remainingBalance: 0,
        idempotencyKey: "",
        refund: async () => null,
      },
    };
  }

  const cost = estimateModelCreditCost(kind, modelId, quantity, resolution);
  const idempotencyKey = `gen_${kind}_${crypto.randomUUID()}`;

  const { data: debitRows, error: debitError } = await admin.rpc(
    "consume_credits",
    {
      p_user_id: user.id,
      p_cost: cost,
      p_model_id: modelId,
      p_idempotency_key: idempotencyKey,
      p_metadata: {
        provider,
        kind,
        quantity,
      },
    }
  );

  if (debitError) {
    return {
      ok: false,
      status: 500,
      error: `Credit debit failed: ${debitError.message}`,
      code: "DEBIT_ERROR",
    };
  }

  const row = Array.isArray(debitRows) ? debitRows[0] : debitRows;
  const ok = Boolean(row?.ok);
  const remainingBalance =
    typeof row?.remaining_balance === "number" ? row.remaining_balance : 0;

  if (!ok) {
    return {
      ok: false,
      status: 402,
      error: `Insufficient credits (${remainingBalance} available, ${cost} required). Top up in Pricing or switch to BYOK.`,
      code: "INSUFFICIENT_CREDITS",
      balance: remainingBalance,
      required: cost,
    };
  }

  const refund = async (amount: number, reasonDetail?: string) => {
    const safeAmount = Math.min(cost, Math.max(0, Math.floor(amount)));
    if (safeAmount <= 0) return remainingBalance;

    const { data: newBalance } = await admin.rpc("refund_credits", {
      p_user_id: user.id,
      p_amount: safeAmount,
      p_model_id: modelId,
      p_idempotency_key: `${idempotencyKey}_refund`,
      p_metadata: {
        provider,
        kind,
        original_debit_key: idempotencyKey,
        reason_detail: reasonDetail || "provider_error",
      },
    });

    return typeof newBalance === "number" ? newBalance : null;
  };

  return {
    ok: true,
    context: {
      mode: "credits",
      apiKey: serverApiKey,
      userId: user.id,
      cost,
      remainingBalance,
      idempotencyKey,
      refund,
    },
  };
}
