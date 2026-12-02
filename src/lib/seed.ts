import "dotenv/config";

import { eq } from "drizzle-orm";
import { auth } from "./auth";
import { db } from "./db";
import { account, user } from "./auth-schema";

/**
 * Creates (or resets) the single owner account from ADMIN_EMAIL /
 * ADMIN_PASSWORD in .env.
 *
 * Run with the sign-up gate temporarily open for this process only:
 *   SEED_ADMIN=1 bun run db:seed
 *
 * Re-running is safe: the existing owner row is replaced and past game
 * sessions are kept (their creator link is set to null).
 */
async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Gaming Station Owner";

  if (!email || !password) {
    throw new Error(
      "ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env before seeding.",
    );
  }
  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD must be at least 8 characters.");
  }

  const existing = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.email, email));

  if (existing.length > 0) {
    await db.delete(account).where(eq(account.userId, existing[0].id));
    await db.delete(user).where(eq(user.id, existing[0].id));
    console.log(`Removed existing owner account for ${email}.`);
  }

  await auth.api.signUpEmail({
    body: { email, password, name },
  });

  console.log(`Owner account ready: ${email}`);
  console.log("Sign in at /admin/login");
}

main()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
