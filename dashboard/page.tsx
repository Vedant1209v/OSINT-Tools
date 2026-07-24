import type { Metadata } from "next";
import { DashboardClient } from "@/components/shared/dashboard-client";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your favorites, bookmarks, recently viewed tools, and activity in one place.",
};

export default function DashboardPage() {
  return <DashboardClient />;
}
