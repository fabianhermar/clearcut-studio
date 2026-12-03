import type { Log } from "@sentry/nextjs";

const SENSITIVE_KEY_PATTERN = /(api[_-]?key|token|secret|password|authorization|cookie)/i;

/**
 * Shared `beforeSendLog` hook for client, server, and edge runtimes.
 * - Drops noisy `trace` and `debug` logs in production.
 * - Strips sensitive attribute keys as defense-in-depth before transmission.
 */
export function beforeSendSentryLog(log: Log): Log | null {
  if (
    process.env.NODE_ENV === "production" &&
    (log.level === "debug" || log.level === "trace")
  ) {
    return null;
  }

  if (log.attributes) {
    for (const key of Object.keys(log.attributes)) {
      if (SENSITIVE_KEY_PATTERN.test(key)) {
        delete log.attributes[key];
      }
    }
  }

  return log;
}
