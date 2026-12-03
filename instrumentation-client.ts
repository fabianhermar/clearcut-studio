import * as Sentry from "@sentry/nextjs";
import { beforeSendSentryLog } from "./lib/sentry-logging";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.NODE_ENV,

  // Route browser events through our Next.js server to avoid ad blockers
  tunnel: "/monitoring",

  // Capture 100% of traces in development, 10% in production
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,

  // Filter noisy levels in production and scrub sensitive attributes
  beforeSendLog: beforeSendSentryLog,

  integrations: [
    // Capture Session Replay for debugging user-facing errors
    Sentry.replayIntegration(),
    // Allow users to submit bug reports directly from the app
    Sentry.feedbackIntegration({
      colorScheme: "system",
    }),
    // Forward console.warn and console.error calls as structured Sentry logs
    Sentry.consoleLoggingIntegration({
      levels: ["warn", "error"],
    }),
  ],

  // Capture replays for 10% of all sessions, plus 100% of sessions with an error
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
