import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export default async function AdminLoginPage() {
  // Already signed in as the owner? Skip the form.
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return <AdminLoginForm />;
}
