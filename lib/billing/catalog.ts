export type BillingProductCode =
  | "pack_starter"
  | "pack_creator"
  | "pack_studio"
  | "sub_pro_monthly";

export type BillingProductType = "pack" | "subscription";

export interface BillingProduct {
  code: BillingProductCode;
  type: BillingProductType;
  priceUsd: number;
  credits: number;
  popular?: boolean;
  envVar: string;
  es: {
    name: string;
    badge: string;
    description: string;
    cta: string;
    highlights: string[];
  };
  en: {
    name: string;
    badge: string;
    description: string;
    cta: string;
    highlights: string[];
  };
}

export const BILLING_PRODUCTS: BillingProduct[] = [
  {
    code: "pack_starter",
    type: "pack",
    priceUsd: 5,
    credits: 500,
    envVar: "POLAR_PRODUCT_PACK_STARTER",
    es: {
      name: "Lumen",
      badge: "Pago único · Sin vencimiento",
      description: "La chispa inicial para probar Latent sin configurar API keys ni suscripciones.",
      cta: "Comprar 500 créditos",
      highlights: [
        "500 créditos (≈ 62 imágenes estándar o 125 rápidas)",
        "Válido para imagen, video y audio",
        "Nunca expiran",
      ],
    },
    en: {
      name: "Lumen",
      badge: "One-time · Never expires",
      description: "The initial spark to try Latent without managing API keys or subscriptions.",
      cta: "Buy 500 credits",
      highlights: [
        "500 credits (≈ 62 standard or 125 fast images)",
        "Works across image, video, and audio",
        "Credits never expire",
      ],
    },
  },
  {
    code: "pack_creator",
    type: "pack",
    priceUsd: 15,
    credits: 1800,
    popular: true,
    envVar: "POLAR_PRODUCT_PACK_CREATOR",
    es: {
      name: "Prism",
      badge: "Más popular · +20% extra",
      description: "El balance ideal para creadores, diseñadores y lotes frecuentes de assets.",
      cta: "Comprar 1,800 créditos",
      highlights: [
        "1,800 créditos (≈ 225 imágenes o 20 clips de video)",
        "Todos los modelos Cloud AI desbloqueados",
        "Nunca expiran",
      ],
    },
    en: {
      name: "Prism",
      badge: "Most popular · +20% bonus",
      description: "The ideal balance for creators, designers, and frequent asset batches.",
      cta: "Buy 1,800 credits",
      highlights: [
        "1,800 credits (≈ 225 images or 20 video clips)",
        "All Cloud AI models unlocked",
        "Credits never expire",
      ],
    },
  },
  {
    code: "pack_studio",
    type: "pack",
    priceUsd: 35,
    credits: 4800,
    envVar: "POLAR_PRODUCT_PACK_STUDIO",
    es: {
      name: "Spectrum",
      badge: "Alto volumen · +37% extra",
      description: "Máximo alcance para producción intensiva de imagen 4K/8K, audio y video IA.",
      cta: "Comprar 4,800 créditos",
      highlights: [
        "4,800 créditos (≈ 600 imágenes o 53 clips de video)",
        "Menor costo por crédito en pago único",
        "Nunca expiran",
      ],
    },
    en: {
      name: "Spectrum",
      badge: "High volume · +37% bonus",
      description: "Full range built for heavy 4K/8K image, audio, and AI video production.",
      cta: "Buy 4,800 credits",
      highlights: [
        "4,800 credits (≈ 600 images or 53 video clips)",
        "Lowest one-time cost per credit",
        "Credits never expire",
      ],
    },
  },
  {
    code: "sub_pro_monthly",
    type: "subscription",
    priceUsd: 14,
    credits: 2000,
    popular: true,
    envVar: "POLAR_PRODUCT_SUB_PRO_MONTHLY",
    es: {
      name: "Latent Pass",
      badge: "Suscripción mensual opcional",
      description: "Recarga automática mensual con la mejor tarifa por crédito para uso recurrente.",
      cta: "Activar Latent Pass ($14/mes)",
      highlights: [
        "2,000 créditos cada mes (hasta 30% más económico)",
        "Compatible con todos los futuros módulos Cloud AI",
        "Cancela en 1 clic · BYOK sigue siendo 100% gratis",
      ],
    },
    en: {
      name: "Latent Pass",
      badge: "Optional monthly subscription",
      description: "Automatic monthly credit refill at the lowest rate for regular workflows.",
      cta: "Get Latent Pass ($14/mo)",
      highlights: [
        "2,000 credits every month (up to 30% savings)",
        "Covers all upcoming ClearCut Cloud AI modules",
        "Cancel in 1 click · BYOK always stays free",
      ],
    },
  },
];

export function getBillingProduct(code: string): BillingProduct | undefined {
  return BILLING_PRODUCTS.find((p) => p.code === code);
}

/**
 * Model id the provider adapters will really call. `customModel` only applies to the "custom"
 * provider; trusting it elsewhere would let clients be charged for a cheaper model.
 */
export function resolveExecutedModelId(body: {
  provider: string;
  model: string;
  customModel?: string;
}): string {
  return (body.provider === "custom" && body.customModel?.trim()) || body.model;
}

/**
 * Estimates credit cost for a Latent generation.
 * Supports resolution-aware scaling for images (0.5K, 1K, 2K, 4K, 8K).
 * Used both for UI preview and server-side atomic debits.
 */
export function estimateModelCreditCost(
  kind: "image" | "video" | "audio",
  modelId: string,
  quantity = 1,
  resolution: "0.5K" | "1K" | "2K" | "4K" | "8K" = "1K"
): number {
  const id = modelId.toLowerCase();
  const safeQty = Math.max(1, Math.min(16, Math.floor(quantity)));

  if (kind === "video") {
    const unit = /\b(lite|fast|mini)\b/.test(id) ? 50 : 90;
    return unit * safeQty;
  }

  if (kind === "audio") {
    const unit =
      id.includes("lyria") || id.includes("music") || id.includes("stable-audio")
        ? 20
        : 5;
    return unit * safeQty;
  }

  // Image base tiers at 1K (1 credit = $0.01 USD base)
  let baseUnit = 8;
  if (/\b(lite|schnell|mini)\b/.test(id)) {
    baseUnit = 4;
  } else if (
    /\b(pro|sunburst|ultra|max)\b/.test(id) ||
    id.includes("gpt-image-2") ||
    id.includes("nano-banana-3")
  ) {
    baseUnit = 15;
  }

  const resolutionMultiplier =
    resolution === "0.5K"
      ? 0.75
      : resolution === "2K"
      ? 1.5
      : resolution === "4K"
      ? 2
      : resolution === "8K"
      ? 3
      : 1;

  const unit = Math.max(2, Math.round(baseUnit * resolutionMultiplier));
  return unit * safeQty;
}
