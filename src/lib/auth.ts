import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db";
import * as authSchema from "./auth-schema";
import { sendPasswordResetEmail } from "./email";

const isProduction = process.env.NODE_ENV === "production";

/**
 * Hosts a reset link is allowed to point at. Derived from the browser's
 * Origin header, so it must be checked: an attacker who could spoof Origin
 * would otherwise make the owner's reset email link to their own site.
 */
const ALLOWED_RESET_HOST_PATTERNS: RegExp[] = [
  /^localhost(:\d+)?$/,
  /^127\.0\.0\.1(:\d+)?$/,
  /^[\w-]+(\.[\w-]+)*\.e2b\.app$/,
  /^[\w-]+(\.[\w-]+)*\.app$/,
  /^[\w-]+(\.[\w-]+)*\.dev$/,
  /^[\w-]+(\.[\w-]+)*\.ai$/,
];

function isAllowedResetOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;

    const allowlist = [
      process.env.BETTER_AUTH_URL,
      process.env.NEXT_PUBLIC_SITE_URL,
    ]
      .filter(Boolean)
      .map((value) => {
        try {
          return new URL(value as string).origin;
        } catch {
          return null;
        }
      });

    if (allowlist.includes(url.origin)) return true;
    if (isProduction) return false;

    return ALLOWED_RESET_HOST_PATTERNS.some((pattern) =>
      pattern.test(url.host),
    );
  } catch {
    return false;
  }
}

/**
 * Where the "set a new password" page lives. In production we use the
 * configured origin; in preview/dev the browser's Origin header is the only
 * correct answer because the preview URL changes per sandbox.
 */
function resolveResetOrigin(request?: Request): string {
  const configured = process.env.BETTER_AUTH_URL?.trim();
  if (isProduction && configured) {
    try {
      return new URL(configured).origin;
    } catch {
      /* fall through */
    }
  }

  const browserOrigin = request?.headers.get("origin")?.trim();
  if (browserOrigin && isAllowedResetOrigin(browserOrigin)) {
    return new URL(browserOrigin).origin;
  }

  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (site) {
    try {
      return new URL(site).origin;
    } catch {
      /* fall through */
    }
  }

  return "http://localhost:4000";
}

/**
 * Sign-up is closed by default: the owner account is created by `db:seed`.
 * The seed script sets `SEED_ADMIN=1` for its own process only, so the
 * public sign-up endpoint never opens in a running deployment.
 */
const signUpEnabled = process.env.SEED_ADMIN === "1";

/**
 * The preview app is served from cross-origin hosts and embedded in an
 * iframe, so in development we allow those hosts and use SameSite=None
 * cookies. Production uses the plain production origin and default cookies.
 */
const devBaseUrl = {
  allowedHosts: ["localhost:*", "*.app", "*.dev", "*.ai", "*.e2b.app"],
  fallback: "http://localhost:4000",
  protocol: "auto" as const,
};

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema: authSchema }),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: isProduction ? process.env.BETTER_AUTH_URL : devBaseUrl,
  trustedOrigins: isProduction
    ? [process.env.BETTER_AUTH_URL ?? ""].filter(Boolean)
    : [
        "http://localhost:*",
        "https://*.app",
        "https://*.dev",
        "https://*.ai",
        "https://*.e2b.app",
      ],
  emailAndPassword: {
    enabled: true,
    disableSignUp: !signUpEnabled,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    // Reset links stay valid for 30 minutes, and a successful reset signs
    // the owner out everywhere so a stolen session can't linger.
    resetPasswordTokenExpiresIn: 30 * 60,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, token }, request) => {
      // Defence in depth: only the configured owner address ever receives a
      // reset email, even if another account somehow exists.
      const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
      if (adminEmail && user.email.trim().toLowerCase() !== adminEmail) return;

      const origin = resolveResetOrigin(request);
      const resetUrl = `${origin}/admin/reset-password?token=${encodeURIComponent(token)}`;

      await sendPasswordResetEmail({ to: user.email, resetUrl });
    },
  },
  advanced: isProduction
    ? undefined
    : {
        defaultCookieAttributes: {
          sameSite: "none",
          secure: true,
          partitioned: true,
        },
      },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },
});
