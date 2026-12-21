import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTrendingTools } from "@/data/tools";
import { ToolCard } from "@/components/tools/tool-card";
import { Section, Eyebrow } from "@/components/ui/primitives";

export function FeaturedTools() {
  const featured = getTrendingTools(8);

  return (
    <Section>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Trending this month</Eyebrow>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Featured Tools</h2>
        </div>
        <Link href="/tools" className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
          View all tools <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((tool, i) => (
          <ToolCard key={tool.id} tool={tool} index={i} />
        ))}
      </div>
    </Section>
  );
}
