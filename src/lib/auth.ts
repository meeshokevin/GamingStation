import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db";
import * as authSchema from "./auth-schema";

const isProduction = process.env.NODE_ENV === "production";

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
