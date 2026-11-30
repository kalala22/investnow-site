import { redirect } from "next/navigation";

// L'admin s'ouvre sur la liste des sessions.
export default function AdminIndexPage() {
  redirect("/admin/sessions");
}
