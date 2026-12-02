import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin";
import { ForgotPasswordForm } from "@/components/admin/forgot-password-form";

export default async function AdminForgotPasswordPage() {
  // A signed-in owner has no need for a reset link.
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return <ForgotPasswordForm />;
}
