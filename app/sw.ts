import { defaultCache } from "@serwist/next/worker";
import type { PrecacheEntry, SerwistGlobalConfig } from "serwist";
import { NetworkOnly, PrecacheFallbackPlugin, Serwist, type Strategy } from "serwist";

// This declares the value of `injectionPoint` to TypeScript.
// `injectionPoint` is the string that will be replaced by the
// actual precache manifest. By default, this string is set to
// `"self.__SW_MANIFEST"`.
declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: WorkerGlobalScope;

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: [
    {
      // Account data (credit balance, billing) must never be served from a device cache
      matcher: ({ sameOrigin, url }) => sameOrigin && url.pathname.startsWith("/api/"),
      handler: new NetworkOnly(),
    },
    ...defaultCache,
  ],
});

// Serwist's `fallbacks` option only reaches handlers that are `instanceof` its own Strategy class.
// `defaultCache` may come from a second installed copy of serwist, which it silently skips, so
// attach the offline page by hand.
const offlineFallback = new PrecacheFallbackPlugin({
  fallbackUrls: [
    {
      url: "/offline",
      matcher: ({ request }) => request.destination === "document",
    },
  ],
  serwist,
});
for (const { handler } of defaultCache) {
  if ("plugins" in handler) (handler as Strategy).plugins.push(offlineFallback);
}

serwist.addEventListeners();
