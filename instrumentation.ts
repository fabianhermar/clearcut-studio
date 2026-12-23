import * as Sentry from "@sentry/nextjs";

export async function register() {
  // On Cloudflare the Worker entry (worker.ts) initializes Sentry
  if (globalThis.navigator?.userAgent === "Cloudflare-Workers") return;

  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("./sentry.edge.config");
  }
}

export const onRequestError = Sentry.captureRequestError;
