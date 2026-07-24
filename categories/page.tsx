import type { Metadata } from "next";
import Link from "next/link";
import * as Icons from "lucide-react";
import { categories } from "@/data/categories";
import { getToolsByCategory } from "@/data/tools";
import { Section, Eyebrow } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse all 20 cybersecurity tool categories, from OSINT and reconnaissance to reverse engineering and digital forensics.",
};

export default function CategoriesPage() {
  return (
    <Section>
      <div className="mb-10 text-center">
        <Eyebrow>Full directory</Eyebrow>
        <h1 className="font-display text-4xl font-bold text-white">All Categories</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          Every tool in the hub is organized into one or more of these 20 disciplines.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const Icon = (Icons as any)[cat.icon] ?? Icons.Shield;
          const count = getToolsByCategory(cat.slug).length;
          return (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="glass neon-border group rounded-2xl p-6 transition-transform hover:-translate-y-1"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold text-white">{cat.name}</h2>
              <p className="mt-1.5 text-sm text-slate-400">{cat.description}</p>
              <p className="mt-3 text-xs font-medium text-primary">{count} tools →</p>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
