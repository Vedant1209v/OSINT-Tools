"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { tools } from "@/data/tools";
import { ToolCard } from "@/components/tools/tool-card";
import { SearchBar } from "@/components/tools/search-bar";
import { FilterPanel, defaultFilters, applyFilters, ToolFilters } from "@/components/tools/filter-panel";
import { Skeleton } from "@/components/ui/primitives";
import { useSearchHistory } from "@/hooks/use-tool-collections";

const PAGE_SIZE = 12;

export function ToolsPageClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [filters, setFilters] = useState<ToolFilters>(defaultFilters);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const history = useSearchHistory();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (query.trim().length > 1) {
      const t = setTimeout(() => history.add(query.trim()), 600);
      return () => clearTimeout(t);
    }
  }, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = tools;

    if (q) {
      result = result.filter((t) =>
        [t.name, t.description, t.tagline, ...t.categories, ...t.tags].some((field) =>
          field.toLowerCase().includes(q)
        )
      );
    }

    return applyFilters(result, filters);
  }, [query, filters]);

  const visibleTools = filteredTools.slice(0, visibleCount);
  const hasMore = visibleCount < filteredTools.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">All Tools</h1>
        <p className="mt-2 text-slate-400">
          {filteredTools.length} of {tools.length} tools matching your search and filters.
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <SearchBar value={query} onChange={(v) => { setQuery(v); setVisibleCount(PAGE_SIZE); }} className="flex-1" />
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="glass flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm text-slate-300 hover:text-primary lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <div className="hidden lg:block">
          <FilterPanel filters={filters} onChange={(f) => { setFilters(f); setVisibleCount(PAGE_SIZE); }} />
        </div>

        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm lg:hidden" onClick={() => setMobileFiltersOpen(false)}>
            <div className="absolute right-0 top-0 h-full w-80 overflow-y-auto bg-background p-4" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setMobileFiltersOpen(false)} className="mb-4 flex items-center gap-2 text-sm text-slate-400">
                <X className="h-4 w-4" /> Close
              </button>
              <FilterPanel filters={filters} onChange={(f) => { setFilters(f); setVisibleCount(PAGE_SIZE); }} />
            </div>
          </div>
        )}

        <div>
          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-56 rounded-2xl" />
              ))}
            </div>
          ) : visibleTools.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center">
              <p className="text-slate-400">No tools match your search. Try a different keyword or clear your filters.</p>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {visibleTools.map((tool, i) => (
                  <ToolCard key={tool.id} tool={tool} index={i} />
                ))}
              </div>
              {hasMore && (
                <div className="mt-10 flex justify-center">
                  <button
                    onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
                    className="rounded-xl border border-white/10 bg-surface/60 px-6 py-2.5 text-sm text-slate-300 hover:border-primary/40 hover:text-primary"
                  >
                    Load more tools
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
