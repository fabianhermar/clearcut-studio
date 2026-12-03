import * as Sentry from "@sentry/nextjs";
import { beforeSendSentryLog } from "./lib/sentry-logging";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.VERCEL_ENV || process.env.NODE_ENV,

  // Capture 100% of traces in development, 10% in production
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,

  // Filter noisy levels in production and scrub sensitive attributes
  beforeSendLog: beforeSendSentryLog,

  integrations: [
    // Serve the browser tunnel at /monitoring to avoid ad blockers
    Sentry.serveTunnelIntegration({ path: "/monitoring" }),
    // Forward server console.warn and console.error calls as structured Sentry logs
    Sentry.consoleLoggingIntegration({
      levels: ["warn", "error"],
    }),
  ],
});
