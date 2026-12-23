// Cloudflare Worker entry: the OpenNext handler with security headers and Sentry's server SDK.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/cloudflare/
import * as Sentry from "@sentry/nextjs/cloudflare";
// @ts-ignore `.open-next/worker.js` is generated at build time
import handler from "./.open-next/worker.js";
import { beforeSendSentryLog } from "./lib/sentry-logging";
import { withSecurityHeaders } from "./lib/worker-security-headers";

export default Sentry.withSentry(
  (env: { NEXT_PUBLIC_SENTRY_DSN?: string }) => ({
    // A runtime variable of the Worker: the value inlined by `next build` does not reach this file
    dsn: env.NEXT_PUBLIC_SENTRY_DSN,
    environment: "production",
    tracesSampleRate: 0.1,
    beforeSendLog: beforeSendSentryLog,
    integrations: [Sentry.consoleLoggingIntegration({ levels: ["warn", "error"] })],
  }),
  {
    async fetch(...args: [Request, unknown, unknown]) {
      return withSecurityHeaders(await handler.fetch(...args));
    },
  }
);
