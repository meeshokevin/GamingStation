import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

/**
 * Returns the session only when it belongs to the configured owner email.
 * Any other account (or no session) is treated as signed out, so even if a
 * stray account were created it could never reach the admin area.
 */
export async function getAdminSession() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail) return null;
  if (session.user.email.trim().toLowerCase() !== adminEmail) return null;

  return session;
}

/** Server-side gate for admin pages. */
export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}
