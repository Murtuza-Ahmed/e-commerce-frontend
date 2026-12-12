import * as Sentry from "@sentry/react";

/**
 * Sentry error monitoring — sirf production build me chalta hai,
 * taake local dev ke errors dashboard ko spam na karen.
 * DSN public identifier hai, secret nahi.
 *
 * Ye file sirf main.tsx (browser entry) se import hoti hai,
 * prerender/SSR entry isay touch nahi karta.
 */
if (import.meta.env.PROD) {
  Sentry.init({
    dsn: "https://fb93d4f555c48732b2a43d5403f7ec99@o4512562331975680.ingest.de.sentry.io/4512588161220688",
    environment: import.meta.env.MODE,
    integrations: [Sentry.browserTracingIntegration()],
    tracesSampleRate: 0.2,
  });
}
