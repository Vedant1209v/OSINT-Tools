import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as Icons from "lucide-react";
import { ChevronRight } from "lucide-react";
import { categories, getCategory } from "@/data/categories";
import { getToolsByCategory } from "@/data/tools";
import { ToolCard } from "@/components/tools/tool-card";
import { Section } from "@/components/ui/primitives";

type Params = Promise<{ category: string }>;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return { title: "Category not found" };
  return { title: cat.name, description: cat.description };
}

export default async function CategoryDetailPage({ params }: { params: Params }) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const catTools = getToolsByCategory(cat.slug);
  const Icon = (Icons as any)[cat.icon] ?? Icons.Shield;

  return (
    <Section>
      <div className="mb-2 flex items-center gap-1.5 text-sm text-slate-500">
        <Link href="/categories" className="hover:text-primary">Categories</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-300">{cat.name}</span>
      </div>

      <div className="mb-10 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Icon className="h-7 w-7" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-white">{cat.name}</h1>
          <p className="mt-1 text-slate-400">{cat.description}</p>
        </div>
      </div>

      {catTools.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center text-slate-400">
          No tools listed under this category yet.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {catTools.map((tool, i) => (
            <ToolCard key={tool.id} tool={tool} index={i} />
          ))}
        </div>
      )}
    </Section>
  );
}
