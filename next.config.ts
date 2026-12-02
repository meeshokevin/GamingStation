import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

/**
 * The Ideavo preview renders the app inside a cross-origin iframe.
 * Strict framing headers are therefore applied in production only, and can be
 * relaxed for embedded previews with DISABLE_FRAME_GUARD=1.
 */
const frameGuardEnabled = isProduction && process.env.DISABLE_FRAME_GUARD !== "1";

/**
 * Content Security Policy.
 *
 * Notes on the two unavoidable allowances:
 *  - `'unsafe-inline'` in script-src is required because Next.js inlines its
 *    hydration bootstrap on statically rendered pages. Upgrade path: adopt
 *    nonce-based CSP via middleware (see DEPLOYMENT.md).
 *  - `cdn.jsdelivr.net` is required for the platform-injected Ideavo script.
 *    Remove it if you fork the site outside this environment.
 * Everything else is locked to self, Google Fonts and the Maps iframe.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://wa.me https://cdn.jsdelivr.net",
  "frame-src https://www.google.com https://maps.google.com",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const baseHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const productionHeaders = [
  ...baseHeaders,
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  ...(frameGuardEnabled
    ? [{ key: "X-Frame-Options", value: "DENY" }]
    : []),
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: false,
  poweredByHeader: false,
  images: {
    unoptimized: process.env.NODE_ENV === "development",
    // No remote images are used; keep the surface minimal.
    remotePatterns: [],
  },
  // Required for the Ideavo preview iframe during development.
  allowedDevOrigins: ["**.app", "**.dev", "**.ai"],
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  turbopack: {
    rules: {
      "*.{jsx,tsx}": {
        condition: { not: "foreign" },
        loaders: [require.resolve("@ideavo/webpack-tagger")],
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: isProduction ? productionHeaders : baseHeaders,
      },
    ];
  },
} as NextConfig;

export default nextConfig;
