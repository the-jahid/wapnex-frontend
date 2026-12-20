import { redirect } from "next/navigation";

// /dashboard opens the chat agents list.
export default function DashboardPage() {
  redirect("/dashboard/chat");
}
