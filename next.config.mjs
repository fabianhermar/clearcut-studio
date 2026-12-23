import crypto from "node:crypto";
import withSerwistInit from "@serwist/next";
import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:${isDev ? " 'unsafe-eval'" : ""} https://umbral.boxode.org https://va.vercel-scripts.com https://accounts.google.com`,
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' blob: data: https://*.supabase.co wss://*.supabase.co https://umbral.boxode.org https://*.ingest.us.sentry.io https://*.ingest.de.sentry.io https://*.ingest.sentry.io https://vitals.vercel-insights.com https://va.vercel-scripts.com https://staticimgly.com https://cdn.jsdelivr.net https://unpkg.com https://www.googleapis.com https://oauth2.googleapis.com https://accounts.google.com",
  "frame-src 'self' https://accounts.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://*.supabase.co https://buy.polar.sh https://polar.sh",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const publicAssetCache = "public, max-age=86400, stale-while-revalidate=604800";

const nextConfig = {
  poweredByHeader: false,
  experimental: {
    // Serves app/global-not-found.tsx as a static 404 (the root layout lives under [lang])
    globalNotFound: true,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: contentSecurityPolicy,
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'require-corp',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
        ],
      },
      {
        // File names in /public carry no hash, so cache them for a day instead of "immutable".
        // Hashed assets under /_next/static already get immutable caching from Next.js.
        source:
          '/(demos|logos|mockups|img|blog|favicon|wasm|workers)/(.*\\.(?:png|jpg|jpeg|webp|avif|svg|ico|webmanifest|wasm|js))',
        headers: [{ key: 'Cache-Control', value: publicAssetCache }],
      },
      {
        source: '/(favicon\\.ico|og-image\\.png)',
        headers: [{ key: 'Cache-Control', value: publicAssetCache }],
      },
      {
        source: '/sw.js',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
      },
    ]
  },
}

/**
 * Precache only what the offline page needs. Everything else (tool workspaces, ONNX runtime...)
 * is cached the first time it is used, instead of being downloaded by every new visitor.
 */
const OFFLINE_ENTRYPOINTS = ["main-app", "app/offline/layout", "app/offline/page"];

async function keepOnlyOfflineAssets(entries, compilation) {
  const files = new Set();
  for (const name of OFFLINE_ENTRYPOINTS) {
    const entrypoint = compilation?.entrypoints.get(name);
    if (!entrypoint) {
      throw new Error(`[serwist] Entrypoint "${name}" not found: the offline page would break.`);
    }
    for (const file of entrypoint.getFiles()) files.add(file);
  }
  const manifest = entries.filter(
    ({ url }) =>
      url === "/offline" ||
      url.endsWith(".woff2") ||
      [...files].some((file) => url.endsWith(`/${file}`))
  );
  return { manifest, warnings: [] };
}

const withSerwist = withSerwistInit({
  swSrc: "app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development",
  // Reloading on reconnect would discard the image being edited
  reloadOnOnline: false,
  additionalPrecacheEntries: [
    {
      url: "/offline",
      revision: process.env.VERCEL_GIT_COMMIT_SHA || crypto.randomUUID(),
    },
  ],
  manifestTransforms: [keepOnlyOfflineAssets],
});

export default withSentryConfig(withSerwist(nextConfig), {
  org: "boxode",
  project: "clearcut-studio",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // Pass the auth token for source map uploads
  authToken: process.env.SENTRY_AUTH_TOKEN,

  // Browsers report straight to Sentry; tunnelling would run a function per event
  tunnelRoute: false,

  // Upload a larger set of source maps for prettier stack traces
  widenClientFileUpload: true,

  webpack: {
    // Tree-shake Sentry debug logger statements to reduce bundle size
    treeshake: {
      removeDebugLogging: true,
    },
  },
});
