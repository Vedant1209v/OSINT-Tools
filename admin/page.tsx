import type { Metadata } from "next";
import { AdminPanelClient } from "@/components/shared/admin-panel-client";

export const metadata: Metadata = {
  title: "Admin",
  description: "Admin panel for managing tools, categories, and site settings (UI demo).",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPanelClient />;
}
