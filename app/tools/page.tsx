import { Suspense } from "react";
import type { Metadata } from "next";
import { ToolsPageClient } from "@/components/tools/tools-page-client";

export const metadata: Metadata = {
  title: "All Tools",
  description: "Browse and search 57 OSINT, reconnaissance, and penetration-testing tools with live filters by category, pricing, and difficulty.",
};

export default function ToolsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16">Loading...</div>}>
      <ToolsPageClient />
    </Suspense>
  );
}
